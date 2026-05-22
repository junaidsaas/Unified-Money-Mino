import React, { Component } from 'react'
import { Form, Row, Col, Button } from 'antd';
import { HTTP } from '../../../../services';
import { AntInput } from '../../../../externalComponents/antd-fields';
import ScreenLoader from '../../../../externalComponents/screen-loader';

class UserEditForm extends Component {
  state = {
    loader: false,
    postLoader: false,
    data: {},
    otherData: {},
    paymentFieldValue: ''
  }
  formRef = React.createRef();

  handleSubmit = (values) => {
    // values.profileImage = this.props.profileImage;
    this.setState({ postLoader: true });
    HTTP('post', '/adminAllUsers/post/updateUser/', values).then(res => {
      this.setState({ postLoader: false });
      if (!res) { return false; }

      values.name = values.first_name+' '+values.last_name;
      this.props.closeModal(values);
      // console.log(res.data);

      // console.log(res);
    })//End http service
  }//End handleSubmit

  getData = (id) => {
    this.setState({ loader: true });
    HTTP('get', '/adminAllUsers/get/getEditUser/' + id).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data, otherData: res.others }, () => {
        this.formRef.current.setFieldsValue(res.data);
        console.log(res.data);
        this.setState({ paymentFieldValue: (res.data.payment_method_ref_id ? res.data.payment_method_ref_id : '') })
      });
      // console.log(res);
    })//End http service
  }//End function

  render() {
    const st = this.state;
    return (
      <ScreenLoader active={st.loader}>
        <Form layout="vertical" ref={this.formRef} onFinish={this.handleSubmit} autoComplete="off" className="form-style">
          <div style={{ 'display': 'none' }}><AntInput name="id" noRequired={true} /></div>
          <Row gutter={25}>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="First Name" name="first_name" placeholder="Please type your first name" />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Last Name" name="last_name" placeholder="Please type your last name" />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Sponsor Name" name="sponsor_name" disabled />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Username" name="username" placeholder="Your username" />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Contact Number" name="contact_number" placeholder="Please type your contact number" />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Email Address" type="email" name="email" placeholder="Please type your email address" />
            </Col>
            <Col lg={8} md={8} sm={12} xs={24}>
              <AntInput label="Country" type="select" name="country_ref_id" options={st.otherData.country_list} />
            </Col>
            {/* <Col lg={8} md={8} sm={12} xs={24}>
            <AntInput label="City/Town" name="city" placeholder="Please type your city or town" />
          </Col>
          <Col lg={8} md={8} sm={12} xs={24}>
            <AntInput label="State/Province" name="state" placeholder="Please type your state or province" />
          </Col> */}
            <Col lg={!st.paymentFieldValue ? 16 : 8} md={!st.paymentFieldValue ? 16 : 8} sm={!st.paymentFieldValue ? 24 : 12} xs={24}>
              <AntInput label="Payment Method" type="select" name="payment_method_ref_id" options={st.otherData.payment_method_list} noRequired={true} onChange={(e) => this.setState({ paymentFieldValue: e })} />
            </Col>
            {st.paymentFieldValue &&
              <Col lg={8} md={8} sm={12} xs={24}>
                <AntInput label="Paypal Email" type="email" name="paypal_email" placeholder="Please type your paypal email address" />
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
  componentDidMount() { this.getData(this.props.id); }//End  componentDidMount
  componentDidUpdate(prevProps) {
    if (prevProps.id !== this.props.id) {
      this.getData(this.props.id);
    }//end if condition
  }//End componentDidUpdate 
}//End class
export default UserEditForm;