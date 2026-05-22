import React, { Component } from 'react'
import { Form, Row, Col, Button } from 'antd';
import { HTTP, SetUserData, GetUserData, RandomAlphaNumber } from '../../../../services';
import { AntInput } from '../../../../externalComponents/antd-fields';
import ScreenLoader from '../../../../externalComponents/screen-loader';
import { connect } from 'react-redux';
import StoreGet from '../../../../../store/get';
import StorePost from '../../../../../store/post';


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
    HTTP('post', '/adminProfile/post/', values).then(res => {
      this.setState({ postLoader: false });
      if (!res) { return false; }
      // console.log(res.data);
      //Update user details for runtime update in app
      res.data.profileImage = res.data.profileImage + '?k=' + RandomAlphaNumber();
      let userUpdatedData = { ...GetUserData(), ...values, ...res.data };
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
          <Row gutter={25}>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="First Name" name="first_name" placeholder="Please type your first name" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Last Name" name="last_name" placeholder="Please type your last name" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Username" name="username" placeholder="Your username" />
            </Col>
            <Col lg={8} md={12} sm={12} xs={24}>
              <AntInput label="Contact Number" name="contact_number" placeholder="Please type your contact number" />
            </Col>
            <Col lg={16} md={24} sm={24} xs={24}>
              <AntInput label="Email Address" type="email" name="email" placeholder="Please type your email address" />
            </Col>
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
    HTTP('get', '/adminProfile/get/').then(res => {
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