import React, { Component } from 'react';
import { Row, Col } from 'antd';
import { Decode64, GetCurrentYear } from '../services';
import { connect } from 'react-redux';
import StoreGet from '../../store/get';
import LoginForm from './partials/login';
import RegistrationForm from './partials/registration';
import ForgetPassword from './partials/forget-password';
import ResetPassword from './partials/reset-password';
import './styles.less';

class Login extends Component {

  constructor(props) {
    super(props);
    this.state = {
      formObj: {
        loginForm: true,
        forgetPassword: false,
        registrationForm: false,
        resetPassUsername: false
      }
    };
  }//End constructor

  changeForm = (formName) => {
    var formArr = this.state.formObj;
    formArr.loginForm = false;
    formArr.forgetPassword = false;
    formArr.registrationForm = false;
    formArr[formName] = true;
    this.setState({ formObj: formArr });
  }//End function

  render() {
    const stv_cd = this.props.stv.company_data;
    const st = this.state.formObj;
    const stv_ad = this.props.stv.app_data;
    const stv_br = this.props.stv.brand;
    return (
      <div>
        <div className="login-container">
          <div className="container">

            <Row gutter={0}>
              <Col lg={st.registrationForm ? 16 : 9} md={st.registrationForm ? 18 : 13} sm={24} xs={24} className="trans">
                <div className="form-section">
                  <a href={stv_cd.webLink} rel="noopener noreferrer" className="company_logo" target="_blank"><img src={`${process.env.PUBLIC_URL}/img/${stv_cd.logo}`} alt="Logo" /></a>
                  {this.state.resetPassUsername ? <ResetPassword username={this.state.resetPassUsername} /> :
                    <span>
                      {st.loginForm &&
                        <React.Fragment>
                          <h1 className="heading">Welcome To Umm</h1>
                          <p className="para">Please login with your personal information by username and password.</p>
                          <LoginForm changeForm={(formName) => this.changeForm(formName)} />
                        </React.Fragment>
                      }
                      {st.registrationForm &&
                        <React.Fragment>
                          <p className="para">Complete the below form to get instant access.</p>
                          <RegistrationForm changeForm={(formName) => this.changeForm(formName)} />
                        </React.Fragment>
                      }
                      {st.forgetPassword &&
                        <React.Fragment>
                          <p className="para">Please provide your username to reset password.</p>
                          <ForgetPassword changeForm={(formName) => this.changeForm(formName)} />
                        </React.Fragment>
                      }
                    </span>}
                </div>
              </Col>
              <Col lg={st.registrationForm ? 8 : 15} md={st.registrationForm ? 6 : 11} sm={24} xs={24} className="bg-section trans">

              </Col>
            </Row>

          </div>
        </div>


        <div className="login-footer text-center p-t-25 p-b-15">
          {/* Copyright &copy; {GetCurrentYear()} {stv_ad.app_name} – All Rights Reserved. | Developed by WEBO Software Solutions */}
          {/* {st.registrationForm && <div className="p-b-5">A COMMUNITY UNIFIED IN BRINGING ABOUT FINANCIAL FREEDOM</div>} */}
          <span className="hide-on-mobile"> Copyright</span> &copy; {GetCurrentYear()} {stv_ad.app_name} – All Rights Reserved.<br />
          Developed by: <a href={stv_br.url} rel="noopener noreferrer" target="_blank" className="fw-500">{stv_br.name}</a>
        </div>


      </div>
    );//End return
  }//End render
  componentDidMount() {
    if (this.props.match.params.data) {
      let data = Decode64(this.props.match.params.data);
      this.setState({ resetPassUsername: data });
    }//End if condition
    if (this.props.match.params.encryptId) {
      this.changeForm('registrationForm');
    }//End if condition
    //console.log(this.props.match.params.data);
  }//End componentDidMount

  componentDidUpdate(prevProps) {
    if (prevProps.match.params.data !== this.props.match.params.data) {
      let data = Decode64(this.props.match.params.data);
      //console.log(data);
      this.setState({ resetPassUsername: data });
    }//end if condition
  }//End componentDidUpdate



}//End class


export default connect(StoreGet)(Login);