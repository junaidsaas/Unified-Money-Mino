/*eslint-disable no-script-url*/
import React, { Component } from 'react';
import { Form, Button } from 'antd';
import { HTTP, Encode64 } from '../../services';
import { AntInput } from '../../externalComponents/antd-fields';

class ForgetPassword extends Component {

  state = { loader: false, msg: {} };

  handleSubmit = (values) => {
    values.forgetPassData = Encode64(values.username);
    // console.log(values);
    this.setState({ loader: true });
    HTTP('post', '/login/post/forget-password/se/ig', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false }
      // console.log(res);
      this.setState({ msg: res.msg });
    });
  }//End handleSubmit


  render() {
    const props = this.props;
    return (
      <Form layout="vertical" className="form" onFinish={this.handleSubmit} autoComplete="off">
        {this.state.msg.msg1 && <p className="para m-t--20-imp" >{this.state.msg.msg1}</p>}
        {this.state.msg.msg2 && <p className="para m-t--20-imp" >{this.state.msg.msg2}</p>}
        <AntInput label="Username" name="username" placeholder="Please type your username" containerClassName="custom-field bb" reqMsg="Required" />
        <div className="flex-sb">
          <Button size="large" className="submitBtn" htmlType="submit" type="primary" loading={this.state.loader}>Send Password</Button>
          <button className="btnToLinkLogin" onClick={() => props.changeForm('loginForm')} >Back to login form?</button>
        </div>
      </Form>
    );
  }
}

export default ForgetPassword;