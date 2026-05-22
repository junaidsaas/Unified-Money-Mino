/*eslint-disable no-script-url*/
import React, { Component } from 'react';
import { withRouter } from "react-router";
import { Form, Button } from 'antd';
import { HTTP } from '../../services';
import { AntInput } from '../../externalComponents/antd-fields';


class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = { loader: false, successMsg: false };
  }//End constructor

  handleSubmit = (values) => {
    values.username = this.props.username;
    this.setState({ loader: true });
    HTTP('post', '/login/post/resetPassword/se/ig', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false }
      // console.log(res);
      //window.location.href = "#/login";
      this.setState({ successMsg: true });
      //this.props.history.push(process.env.PUBLIC_URL + '/login');
    })//End http service
  }//End handleSubmit


  render() {
    return (
      <React.Fragment>

        {this.state.successMsg ?
          <span>
            <div className="form-content text-center" style={{ border: '1px solid #ee9b61', borderRadius: '5px', marginBottom: '10px', padding: '20px' }}>
              <p><i className="las la-check-circle dis-block fs-68 success" /></p>
              <p className="fs-18 fw-500-imp m-0-imp">Password Reset Successful</p>
              <p className="m-t-0-imp">Awesome, you've successfully updated your password.</p>
            </div>
            <div className="form-content">
              <p><Button type="primary" className="btnToLink w-full" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/login')}>Click to Log In using your new password.</Button></p>
            </div>
          </span>
          :
          <span>
            <div className="form-content">
              <p className="fs-18 fw-500-imp">Reset your password</p>
            </div>
            <Form layout="vertical" className="form" onFinish={this.handleSubmit} autoComplete="off">
              <AntInput label="New Password" name="new_password" type="password" placeholder="New Password" containerClassName="custom-field" className="hide_eye" formProps={this.props.form} reqMsg="Required" />
              <AntInput label="Confirm Password" name="confirm_password" type="password" placeholder="Confirm Password" containerClassName="custom-field bb" className="hide_eye" formProps={this.props.form} reqMsg="Required" />
              <Button size="large" className="submitBtn" htmlType="submit" type="primary" loading={this.state.loader}>Reset</Button>
            </Form>
          </span>
        }


      </React.Fragment>
    );//End return
  }//End render
}//End class

export default withRouter(LoginForm);