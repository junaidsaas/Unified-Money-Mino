/*eslint-disable no-script-url*/
import React, { Component } from 'react';
import { Form, Button, message } from 'antd';
import { withRouter } from 'react-router-dom'
import { HTTP, SaveArrLocalStorage } from '../../services';
import { AntInput } from '../../externalComponents/antd-fields';
import $ from 'jquery';


class RegistrationForm extends Component {
  constructor(props) {
    super(props);
    this.state = { loader: false, getLoader: false, list_data: {}, forgetPassword: false, paymentType: '', corruptedLink: false, corruptedLinkMsg: {}, pass: '', c_pass: '', dontMatchPass: false, fixedBoardOnRefLink: false };
  }//End constructor

  formRef = React.createRef();

  handleSubmit = (values) => {
    // e.preventDefault();
    // this.props.form.validateFields((err, values) => {
    // console.log(err)
    // if (!err) {

    delete values.sponsor_name;
    delete values.c_password;

    this.setState({ loader: true });
    // console.log(values);
    values.sponsor_ref_id = this.state.list_data.sponsor_data ? this.state.list_data.sponsor_data.general_user_ref_id : '';
    values.sponsor_parent_ref_id = this.state.list_data.sponsor_data ? this.state.list_data.sponsor_data.parent_id : '';
    values.external_form = this.props.external ? 'true' : '';
    // console.log(values); return false;
    HTTP('post', '/login/post/registration/se/ig', values).then(res => {
      this.setState({ loader: false });
      if (res) {
        // console.log(res);
        SaveArrLocalStorage([res.id, values.full_name, values.email], (this.props.external ? "externalWebPages/confirmEmail" : "confirmEmail"), false, true);
      }//End if condition
    })//End http service
    // }//End if condition
    // });//End form properties
  }//End handleSubmit

  getData = () => {
    this.setState({ getLoader: true, corruptedLink: false });
    var encryptId = (this.props.match.params.encryptId && this.props.match.params.encryptId !== 'e') ? this.props.match.params.encryptId : '';
    let postObj = { id: encryptId };
    HTTP('post', '/login/get/registrationFormData/se/ig/', postObj).then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      res = res.data;
      if (res.link_error_title) {
        this.setState({ corruptedLink: true, corruptedLinkMsg: [res.link_error_title, res.link_error_msg] });
        message.error(<span><strong>{res.link_error_title}</strong> {res.link_error_msg}</span>);
      } else {
        this.setState({ list_data: res, fixedBoardOnRefLink: (res.sponsor_data && res.sponsor_data.parent_board) ? true : false });
        this.formRef.current.setFieldsValue({
          sponsor_name: res.sponsor_data ? res.sponsor_data.name : (res.no_sponsor ? res.no_sponsor : ''),
          board_options_ref_id: res.sponsor_data ? res.sponsor_data.parent_board : '',
          info1: res.info.cashAppCode,
          info2: res.info.paypalEmail
        });
      }//End if condition
    })//End http service
  }//End function

  matchPassword = () => {
    var pass = this.state.pass;
    var c_pass = this.state.c_pass;
    if (!c_pass) { return false };
    // alert(pass,c_pass);
    if (pass !== c_pass) {
      message.error("Password did not match!");
      this.setState({ dontMatchPass: true });
      return false
    }
    this.setState({ dontMatchPass: false });
  }//End function

  setBoldDollarAmount = () => {
    setTimeout(() => {
      $('.ant-select-item-option-content').each(function () {
        var text = $(this).text();
        text = text.replace("(", "<b>(");
        text = text.replace(")", ")</b>");
        $(this).html(text);
      });
    }, 100);
  }//End function


  render() {
    // const paymentList = [{ value: 'paypal', label: 'Paypal' }];
    // const boardList = [{ value: '1', label: 'One board option ($5)' }, { value: '2', label: 'Second board option ($100)' }];
    const props = this.props;
    const ext = this.props.external;
    const st = this.state;



    return (
      <React.Fragment>
        {st.corruptedLink ? <span className="linkErrorMsg"><i className="las la-times-circle" /> <strong>{st.corruptedLinkMsg[0]}</strong> {st.corruptedLinkMsg[1]}</span> : ''}
        {/* {st.dontMatchPass ? <span className="linkErrorMsg"><i className="las la-times-circle" /> Password did not match!</span> : ''} */}
        <Form layout="vertical" className="form" ref={this.formRef} onFinish={this.handleSubmit} autoComplete="off" >
          <div className="side-b-side-2">
            {!ext && <AntInput label="Sponsor Name" name="sponsor_name" placeholder="Your sponsor name" containerClassName="custom-field" reqMsg="Required" disabled noRequired={true} />}
            <AntInput size={ext ? "large" : ''} label="Full Name" name="full_name" placeholder="Your full name" containerClassName={`custom-field ${ext ? ' w-full' : ''}`} reqMsg="Required" />
            {ext && <AntInput size={ext ? "large" : ''} label="Email" name="email" placeholder="Email address" containerClassName="custom-field" reqMsg="Required" />}
          </div>
          <div className={ext ? "side-b-side-2" : "side-b-side-3"}>
            {!ext && <AntInput size={ext ? "large" : ''} label="Email" name="email" placeholder="Email address" containerClassName="custom-field" reqMsg="Required" />}
            <AntInput size={ext ? "large" : ''} label="Country" type="select" name="country_ref_id" options={st.list_data.country_list} containerClassName="custom-field" reqMsg="Required" />
            <AntInput size={ext ? "large" : ''} label="Contact Number" name="contact_number" placeholder="Your Contact Number number" containerClassName="custom-field" reqMsg="Required" />
          </div>
          <div className="side-b-side-3">
            <AntInput size={ext ? "large" : ''} label="Username" name="username" placeholder="Your username" containerClassName="custom-field" reqMsg="Required" />
            <AntInput size={ext ? "large" : ''} label="Password" name="password" type="password" placeholder="Type your password" containerClassName="custom-field" className="hide_eye" reqMsg="Required" onChange={(e) => this.setState({ pass: e.target.value })} onBlur={() => this.matchPassword()} />
            <AntInput size={ext ? "large" : ''} label="Confirm Password" type="password" name="c_password" placeholder="Confirm your password" containerClassName="custom-field" className="hide_eye" reqMsg="Required" onChange={(e) => this.setState({ c_pass: e.target.value })} onBlur={() => this.matchPassword()} />
          </div>
          {/* {ext &&
            <div className="side-b-side-2">
              <AntInput size={ext ? "large" : ''} label="Payment Method" type="select" name="payment_method_ref_id" options={st.list_data.payment_method_list} containerClassName="custom-field" reqMsg="Required" onChange={(e) => this.setState({ paymentType: e })}
                containerStyle={st.paymentType === '' ? { width: '100%' } : {}}
              />
              {st.paymentType === '1' && <AntInput size={ext ? "large" : ''} label="Paypal Email" name="paypal_email" placeholder="Your Paypal email" containerClassName="custom-field" reqMsg="Required" />}
              {st.paymentType === '2' && <AntInput size={ext ? "large" : ''} label="Zelle Email/Phone Number" name="zelle_email_phone" placeholder="Your Zelle email / phone" containerClassName="custom-field" reqMsg="Required" />}
              {st.paymentType === '3' && <AntInput size={ext ? "large" : ''} label="Cash App Code" name="cash_app_code" placeholder="Your Cash App code" containerClassName="custom-field" reqMsg="Required" />}
            </div>
          } */}
          <div className="side-b-side-1">
            <AntInput size={ext ? "large" : ''} label="Board Options" type="select" options={st.list_data.board_list} name="board_options_ref_id" containerClassName="custom-field board-bold-amount" reqMsg="Required" loading={st.getLoader} disabled={st.fixedBoardOnRefLink} onClick={() => this.setBoldDollarAmount()} />
          </div>



          <div className="side-b-side-2 bb">
            <AntInput size={ext ? "large" : ''} label="Cash App Code" name="cash_app_code" containerClassName="custom-field" reqMsg="Required" noRequired={true} />
            <AntInput size={ext ? "large" : ''} label="Paypal Email" name="paypal_email" containerClassName="custom-field" reqMsg="Required" noRequired={true} />
          </div>


          {this.props.external ?
            <Button className="submitBtnExt w-full" htmlType="submit" type="primary" size="large" loading={this.state.loader}>Sign Up</Button>
            :
            <div className="flex-sb flex-m mid-mobile">
              <Button htmlType="submit" type="primary" loading={this.state.loader} disabled={st.corruptedLink || st.dontMatchPass}>Create Account</Button>
              <div>
                <span className="btn-label">Already have an account?</span>  <button className="btnToLinkLogin p-color" onClick={() => props.changeForm('loginForm')} >Sign In <span className="right-arrow"></span></button>
              </div>
            </div>
          }
        </Form>
      </React.Fragment>
    );//End return
  }//End render
  componentDidMount() {
    // if (this.props.match.params.encryptId) {
    this.getData();
    // }//End if condition
  }//End componentDidMount
}//End class

export default withRouter(RegistrationForm);