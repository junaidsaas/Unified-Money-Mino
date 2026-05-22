import React, { Component } from 'react'
import { Button, Alert, notification, Spin } from 'antd';
import { HTTP, SetUserData, GetUserData } from '../../../services';
import { AddGiftSentNotifyToGiftPerson } from '../../../services/fireStoreServices';
import { connect } from 'react-redux';
import StorePost from '../../../../store/post';
import StoreGet from '../../../../store/get';


import './styles.less';

class SendGiftBar extends Component {
  state = {
    loader: false,
    getLoader: false,
    loaderReceive: false,
    userData: GetUserData() ? GetUserData() : {}
  }
  sendGift = () => {
    this.setState({ loader: true });
    HTTP('get', '/gift/post/giftSend').then(res => {
      this.setState({ loader: false });
      if (!res) { return false }
      if (res.extMsg) { notification['info']({ message: res.data.title, description: res.data.msg }); return false; }//End if condition
      // console.log(res);
      if (res.receiver_data) {
        this.setState({ userData: { ...this.state.userData, cl_gift_sent_status: '', amounts: res.data } }, () => {
          SetUserData(this.state.userData);
          AddGiftSentNotifyToGiftPerson(res.receiver_data, res.receiver_data.receiver_id);
        });
      } else {
        this.setState({ userData: { ...this.state.userData, cl_gift_sent_status: '', last_gift_approve_by_gift_person: 'true' } }, () => { SetUserData(this.state.userData); });
      }//End if condition
      this.props.post_stv('ud', this.state.userData);
      // console.log(res);
    })//End http service
  }//End function

  receiveGift = () => {
    this.setState({ loaderReceive: true });
    HTTP('get', '/giftReceiveToggle/post/').then(res => {
      this.setState({ loaderReceive: false });
      if (!res) { return false }
      this.setState({ userData: { ...this.state.userData, rec_btn_toggle_at_bar: "true" } }, () => {
        SetUserData(this.state.userData);
        this.props.post_stv('ud', this.state.userData);
        // console.log(this.state.userData);
      });
    })//End http service
  }//End function


  getData = () => {
    this.setState({ getLoader: true });
    HTTP('get', '/amount/get/').then(res => {
      // console.log(res);
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.setState({ userData: { ...this.state.userData, ...res.data } }, () => {
        SetUserData(this.state.userData);
        this.props.post_stv('ud', this.state.userData);
      });
      // console.log(userUpdatedData);
    });
  }//End function

  render() {
    const st = this.state;
    const userData = GetUserData() ? GetUserData() : {};
    // console.log(userData);
    return (

      (userData.general_user_ref_id && (userData.cl_gift_sent_status === 'pending' || !userData.rec_btn_toggle_at_bar)) && <div className="app-container send-gift-bar-container">
        <Spin spinning={st.getLoader} tip="Please wait, Loading...">
          <Alert message={
            <span>
              <div>
                <strong>Attention!</strong>&nbsp;
                {(userData.cl_gift_sent_status !== 'pending' && userData.last_gift_approve_by_gift_person !== 'true') ? 'Waiting for sent gift approval.' : (userData.last_gift_approve_by_gift_person === 'true' ? 'Please receive gift by clicking "Receive Gift Now" button' : 'Send Your Gift to Upgrade to the Next Level.')}
              </div>
              <div>
                <Button type="primary" size="large" loading={st.loader} onClick={() => this.sendGift()} disabled={userData.cl_gift_sent_status !== 'pending'}>Send Gift Now</Button>
                &nbsp; | &nbsp;
                <Button type="primary" size="large" loading={st.loaderReceive} onClick={() => this.receiveGift()} disabled={userData.last_gift_approve_by_gift_person !== 'true'}>Receive Gift Now</Button>
              </div>
            </span>
          } type="warning" showIcon />
        </Spin>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.state.userData.general_user_ref_id && this.getData()
  }//End componentDidMount
}//End class

export default connect(StoreGet, StorePost)(SendGiftBar);
