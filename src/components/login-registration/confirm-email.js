import React, { Component } from 'react';
import { Button } from 'antd';
import { HTTP, LoadArrLocalStorage } from '../services';

class ConfirmEmail extends Component {

  state = { loader: false, data: ['', '', ''] }

  resendEmail = () => {
    this.setState({ loader: true });
    let data = this.state.data;
    //Add session name to remove after verify email
    let values = { id: data[0], full_name: data[1], email: data[2], sessionName: (this.props.extData ? this.props.extData : this.props.match.params.data) };
    HTTP('post', '/login/post/resendVerificationEmail/se/ig/', values).then(res => {
      this.setState({ loader: false });
    })//End http service
  }//end function

  render() {
    return (
      <div className="conEmail">
        <div className="text-center">
          <img src={`${process.env.PUBLIC_URL}/img/logo.png`} className="img" alt="" />
          <br /><br />
          <h2>Thank You For Registration. Please Verify Your Email Address.</h2>
          <p>An email has been sent to {this.state.data[2]} with a link to verify your email address. Please check your Inbox or Spam/Junk Folder.<br /> If you have not received the email after 15 Minutes. Please contact to support <a href="mailto:support@unifiedmoneyminds.com">support@unifiedmoneyminds.com</a>.</p>
          <Button onClick={() => this.resendEmail()} size="large" type="primary" loading={this.state.loader}>Resend Email</Button> &nbsp;
          {this.props.extData ?
            <Button key={1} onClick={() => window.history.go(-1)} size="large">Go Back </Button> :
            <Button key={2} onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/login')} size="large">Go Back </Button>
          }
        </div>

      </div>
    );//End return
  }//Emd render
  componentWillMount() {
    let data = this.props.extData ? this.props.extData : LoadArrLocalStorage(this.props.match.params.data, true, "/login");
    // console.log(data);
    this.setState({ data });
  }//End componentWillMount
}//End class

export default ConfirmEmail;