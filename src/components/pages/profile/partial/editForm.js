import React, { Component } from 'react'
import { Form, Row, Col, Button } from 'antd';
import { HTTP, SetUserData, GetUserData, RandomAlphaNumber } from '../../../services';
import { AntInput } from '../../../externalComponents/antd-fields';
import ScreenLoader from '../../../externalComponents/screen-loader';
import { connect } from 'react-redux';
import StoreGet from '../../../../store/get';
import StorePost from '../../../../store/post';


class ProfileEditForm extends Component {
  state = {
    loader: false,
    postLoader: false,
    data: {},
    otherData: {},
    paymentFieldValue: ''
  }
  formRef = React.createRef();

  handleSubmit = (values) => {
    values.profileImage = this.props.profileImage;
    this.setState({ postLoader: true });
    HTTP('post', '/profile/post/', values).then(res => {
      this.setState({ postLoader: false });
      if (!res) { return false; }
      // console.log(res.data);
      res.data.profileImage = res.data.profileImage + '?k=' + RandomAlphaNumber();
      //Update user details for runtime update in app
      let userUpdatedData = { ...GetUserData(), ...res.data };
      this.props.post_stv('ud', userUpdatedData);
      SetUserData(userUpdatedData);
      // console.log(res);
    })//End http service
  }//End handleSubmit

  render() {
    const st = this.state;
    return (
      <ScreenLoader active={st.loader}>
        <Form layout="vertical" ref={this.formRef} onFinish={this.handleSubmit} autoComplete="off" className="form-style">
          <div style={{ 'display': 'none' }}><AntInput name="id" noRequired={true} /></div>
          <Row gutter={15}>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="First Name" name="first_name" placeholder="Please type your first name" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Last Name" name="last_name" placeholder="Please type your last name" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Sponsor Name" name="sponsor_name" disabled />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Username" name="username" placeholder="Your username" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Contact Number" name="contact_number" placeholder="Please type your contact number" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Email Address" type="email" name="email" placeholder="Please type your email address" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Country" type="select" name="country_ref_id" options={st.otherData.country_list} />
            </Col>
            {/* <Col lg={8} md={8} sm={12} xs={24}>
            <AntInput label="City/Town" name="city" placeholder="Please type your city or town" />
          </Col>
          <Col lg={8} md={8} sm={12} xs={24}>
            <AntInput label="State/Province" name="state" placeholder="Please type your state or province" />
          </Col> */}
            <Col lg={!st.paymentFieldValue ? 16 : 8} md={12} sm={12} xs={24}>
              <AntInput label="Payment Method" type="select" name="payment_method_ref_id" options={st.otherData.payment_method_list} noRequired={true} onChange={(e) => this.setState({ paymentFieldValue: e })} />
            </Col>
            {st.paymentFieldValue &&
              <Col lg={8} md={12} sm={12} xs={24}>
                {st.paymentFieldValue === '1' && <AntInput label="Paypal Email" type="email" name="paypal_email" placeholder="Please type your Paypal email address" />}
                {st.paymentFieldValue === '2' && <AntInput label="Zelle Email/Phone Number" name="zelle_email_phone" placeholder="Please type your Zelle email / phone" />}
                {st.paymentFieldValue === '3' && <AntInput label="Cash App Code" name="cash_app_code" placeholder="Please type your Cash App code" />}
              </Col>
            }
          </Row>
          <hr className="hr-1 m-b-15" />
          <div className="text-right">
            <Button type="primary" htmlType="submit" size="large" loading={st.postLoader}>Update Profile</Button>
          </div>
        </Form>
      </ScreenLoader>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    this.props.loader(true);
    HTTP('get', '/profile/get/').then(res => {
      this.setState({ loader: false });
      this.props.loader(false);
      if (!res) { return false; }
      this.setState({ data: res.data, otherData: res.others }, () => {
        this.formRef.current.setFieldsValue(res.data);
        this.setState({ paymentFieldValue: (res.data.payment_method_ref_id ? res.data.payment_method_ref_id : '') })
        this.props.getData({ ...res.data, ...res.others });
      });
      // console.log(res);
    })//End http service
  }//End componentDidMount
}//End class
export default connect(StoreGet, StorePost)(ProfileEditForm);