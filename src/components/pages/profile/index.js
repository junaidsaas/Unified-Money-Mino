import React, { Component } from 'react'
import { Row, Col, List, Badge } from 'antd';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import ProfileEditForm from './partial/editForm';
import PageTitle from '../mutual/pageTitle';
import ScreenLoader from '../../externalComponents/screen-loader';
import UploadImage from '../../externalComponents/andt-upload-and-crop-image-component';

import './styles.less';
class UserProfile extends Component {
  state = {
    loader: false,
    data: {},
    profileImgUrl: ''
  }
  render() {
    const dt = this.props.stv.ud;
    const profileImg = this.state.profileImgUrl ? this.state.profileImgUrl : `${window.domainPathUMM}/uploads/user_profiles/${dt.profileImage}`;
    const data = this.state.data;
    return (
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-content">

            <PageTitle
              titleIcon="las la-user"
              titleSpan="User"
              titleHeading="Profile"
              titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
              breadcrumb={[
                { label: 'User Profile' }
              ]}
            />

            <Row gutter={15}>
              <Col lg={6} md={9} sm={24} xs={24} className="text-center view-padding-bottom-767">
                <div className="container">
                  <ScreenLoader active={this.state.loader}>
                    <UploadImage defaultImageUrl={profileImg} onChange={(e) => this.setState({ profileImgUrl: e })} type="image" imageType="circle" />
                    <h2>{data.first_name ? (data.first_name + ' ' + data.last_name) : '-'}</h2>
                    <p>General User</p>
                    <List bordered>
                      <List.Item>
                        <div className="flex-sb-m w-full"><span>Current Level</span><span><Badge count={data.current_level} /></span></div>
                      </List.Item>
                      <List.Item>
                        <div className="flex-sb-m w-full"><span>Total Direct Referrals</span><span><Badge count={data.total_direct_ref} /></span></div>
                      </List.Item>
                    </List>
                  </ScreenLoader>
                </div>
              </Col>
              <Col lg={18} md={15} sm={24} xs={24}>
                <div className="container">
                  <h2 className="m-0-imp">Account Details</h2>
                  <hr className="hr-1" />
                  <ProfileEditForm getData={(data) => this.setState({ data })} loader={(e) => this.setState({ loader: e })} profileImage={this.state.profileImgUrl} />
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    )//End return
  }//End render
}//End class
export default connect(StoreGet)(UserProfile);