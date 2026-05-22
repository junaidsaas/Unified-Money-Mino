/*eslint-disable no-script-url*/
import React, { Component } from 'react';
import { withRouter } from "react-router";
import { Form, Button, Checkbox } from 'antd';
// import { connect } from 'react-redux';
// import StoreGet from '../../../store/get';
import { HTTP, SaveArrLocalStorage, SetUserData } from '../../services';
import { AntInput } from '../../externalComponents/antd-fields';


class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = { loader: false, forgetPassword: false, rememberMe: false };
  }//End constructor

  handleSubmit = (values) => {
    values.remember = this.state.rememberMe;
    // console.log(values);
    // this.props.history.push(process.env.PUBLIC_URL + '/e/overview');
    // return false;

    this.setState({ loader: true });
    HTTP('post', '/login/post/index/se/ig', values).then(res => {
      this.setState({ loader: false });
      //console.log(res);
      if (res) {
        if (res.unverified) {
          SaveArrLocalStorage(res.unverifiedUserData, "unverified", false, true);
        } else {
          if (!res.approve) {
            this.props.history.push(process.env.PUBLIC_URL + '/unapproved');
          } else {
            // console.log(res.data);
            SetUserData(res.data);
            if (res.data.general_user_ref_id) {
              this.props.history.push(process.env.PUBLIC_URL + '/e/overview');
            } else {
              this.props.history.push(process.env.PUBLIC_URL + '/e/dashboard');
            }
          }//End if condition
        }//End if condition
      }//End if condition
    })//End http service

  }//End handleSubmit


  render() {
    // const stv = this.props.stv.app_data;
    const props = this.props;
    return (

      <React.Fragment>
        <Form layout="vertical" className="form" onFinish={this.handleSubmit} autoComplete="off">
          <AntInput label="Username" name="username" placeholder="Please type username" containerClassName="custom-field" reqMsg="Required" preIcon="user" />
          <AntInput label="Password" name="password" type="password" placeholder="Please type password" containerClassName="custom-field bb" className="hide_eye" reqMsg="Required" preIcon="lock" />
          <div className="flex-sb m-b-35">
            <Form.Item className="remember-checkbox">
              <Checkbox onChange={(e) => this.setState({ rememberMe: e ? e.target.checked : false })}>Remember me</Checkbox>
            </Form.Item>
            <button className="btnToLinkLogin" type="button" onClick={() => props.changeForm('forgetPassword')} >Forgot Password?</button>
          </div>
          <div className="mid-mobile">
            <Button htmlType="submit" className="m-r-10" type="primary" loading={this.state.loader}>Login</Button>
            <Button htmlType="button" onClick={() => props.changeForm('registrationForm')}>Sign Up</Button>
          </div>
        </Form>
      </React.Fragment>
    );//End return
  }//End render
}//End class

export default withRouter(LoginForm);