import React, { Component } from 'react'
import { HTTP } from '../../../../services';
import { Descriptions, Row, Col, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import ScreenLoader from '../../../../externalComponents/screen-loader'

class ViewDetails extends Component {
  state = {
    loader: false,
    data: {}
  }
  getData = (id) => {
    this.setState({ loader: true });
    HTTP('post', '/adminAllUsers/get/getSingleUser/' + id).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End function
  render() {
    const d = this.state.data;
    return (
      <ScreenLoader active={this.state.loader}>
        <Row gutter={25}>
          <Col lg={5} md={5} sm={4} xs={24}>
            <div style={{ border: '2px solid red', borderRadius: '100px', width: 'fit-content', padding: '4px' }}>
              <Avatar src={d.profileImage} icon={<UserOutlined />} size={170} />
            </div>
          </Col>
          <Col lg={19} md={19} sm={20} xs={24}>
            <Descriptions bordered size='small' layout="vertical">
              <Descriptions.Item label="Sponsor Name">{d.sponsor_name ? d.sponsor_name : 'Unified'}</Descriptions.Item>
              <Descriptions.Item label="Full Name">{d.name}</Descriptions.Item>
              <Descriptions.Item label="Email">{d.email}</Descriptions.Item>
              <Descriptions.Item label="Country">{d.country_name}</Descriptions.Item>
              <Descriptions.Item label="Contact Number">{d.contact_number}</Descriptions.Item>
              <Descriptions.Item label="Board Option">{d.board_name}</Descriptions.Item>
              <Descriptions.Item label="Current Level">Level {d.current_level}</Descriptions.Item>
              <Descriptions.Item label="Total Referral">{d.totalDirectRef}</Descriptions.Item>
              <Descriptions.Item label="Payment Method">{d.payment_method_name ? d.payment_method_name : '-'}</Descriptions.Item>
              {d.payment_method_name && <Descriptions.Item label="Paypal Email">{d.paypal_email}</Descriptions.Item>}
              <Descriptions.Item label="Username">{d.username}</Descriptions.Item>
              <Descriptions.Item label="Password">{d.password}</Descriptions.Item>
              <Descriptions.Item label="Join Date">{d.join_date}</Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>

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
export default ViewDetails;