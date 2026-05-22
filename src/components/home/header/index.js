import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { withRouter } from "react-router";
import { Row, Col, Avatar, Menu, Dropdown, Badge, Tooltip } from 'antd';
import { UserOutlined, CaretDownOutlined, CheckCircleFilled, ExclamationCircleFilled, SyncOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import StorePost from '../../../store/post';

//FireBase
import FireStore from '../../fireStoreNotification';


// import NavigationHr from '../navigationHr';
import { HTTP, SaveArrLocalStorage, SetUserData, GetUserData, RandomAlphaNumber } from '../../services';
import './styles.less';

// const { SubMenu } = Menu;

class Header extends Component {
  state = {
    adminAmountLoader: false,
    userAmountLoader: false
    // ticket: [],
    // gift: [],
    // message: []
  }
  signOut = () => {
    this.props.history.push(process.env.PUBLIC_URL + '/login');
    localStorage.removeItem(window.appLocalStorage);
    setTimeout(() => { this.props.post_stv('profile_data', null); }, 1000);
    HTTP('get', '/login/get/signOut').then(res => { })//End http service
  }//End function


  setSideNav = e => {
    SaveArrLocalStorage(e, false, 'sideMenu');
    this.props.post_stv('sideNavMenu', e);
  };

  makeTicketNotifySeen = (collectionName, data) => {
    if (Object.keys(data).length > 0) {
      Object.keys(data).map(item => { return data[item].seen = true; })
      let docName = this.props.stv.ud.general_user_ref_id ? this.props.stv.ud.id : 'admin';
      console.log(docName);
      FireStore.collection(collectionName).doc(docName).set(data);
    }//End function
    return false;
  }

  deleteTicketNotification = (collectionName, data, key) => {
    delete data[key]
    let docName = this.props.stv.ud.general_user_ref_id ? this.props.stv.ud.id : 'admin';
    FireStore.collection(collectionName).doc(docName).set(data);
  }//End function

  refreshAdminAmount = () => {
    this.setState({ adminAmountLoader: true });
    HTTP('get', '/adminAmount/get/').then(res => {
      // console.log(res);
      this.setState({ adminAmountLoader: false });
      if (!res) { return false; }

      let userUpdatedData = { ...GetUserData(), adminAmountsCurrent: res.data };
      this.props.post_stv('ud', userUpdatedData);
      SetUserData(userUpdatedData);
      // console.log(userUpdatedData);
    });
  }//End function

  refreshUserAmount = () => {
    this.setState({ userAmountLoader: true });
    HTTP('get', '/amount/get/').then(res => {
      // console.log(res);
      this.setState({ userAmountLoader: false });
      if (!res) { return false; }
      // console.log(GetUserData());
      let userUpdatedData = { ...GetUserData(), ...res.data };
      this.props.post_stv('ud', userUpdatedData);
      SetUserData(userUpdatedData);
      // console.log(userUpdatedData);
    });
  }//End function



  render() {
    const menu = (
      <Menu className="profile_dropdown_antd">
        <Menu.Item key={1}>
          <NavLink exact to={`/e/${this.props.stv.ud.general_user_ref_id ? 'userProfile' : 'adminProfile'}`} onClick={() => this.setSideNav('overview')}><i className="las la-user fs-18" ></i> &nbsp;User Profile</NavLink>
          {/* <i className="sub_menu_icon las la-user-plus fs-18" /> */}
        </Menu.Item>
        {/* <SubMenu className="sub_menu_icon_text" title={`Users Management`} onClick={() => this.setSideNav('userManagement')}>
          <Menu.Item>
            <NavLink exact to="/e/createUser" className="p-r-16-imp"><i className="las la-plus fs-18"></i> &nbsp; Create New User</NavLink>
          </Menu.Item>
          <Menu.Item>
            <NavLink exact to="/e/usersLog" className="p-r-16-imp"><i className="las la-list fs-18"></i> &nbsp; Users Log</NavLink>
          </Menu.Item>
          <Menu.Item>
            <NavLink exact to="/e/usersPermission" className="p-r-16-imp"><i className="las la-unlock fs-18"></i> &nbsp; Users Permission</NavLink>
          </Menu.Item>
        </SubMenu> */}
        <Menu.Item key={2}>
          <NavLink exact to="/e/resetPassword" onClick={() => this.setSideNav('overview')}>
            <i className="las la-key fs-18 pos-relative top-1" />
            &nbsp; Reset Password</NavLink>
          {/* <i className="sub_menu_icon las la-hdd fs-18" /> */}
        </Menu.Item>
        {/* <SubMenu className="sub_menu_icon_text" title={`DB Backup`} onClick={() => this.setSideNav('dbBackup')}>
          <Menu.Item>
            <NavLink exact to="/e/importDB" className="p-r-16-imp"><i className="las la-cloud-download-alt fs-18"></i> &nbsp; Import Backup</NavLink>
          </Menu.Item>
          <Menu.Item>
            <NavLink exact to="/e/exportDB" className="p-r-16-imp"><i className="las la-cloud-upload-alt fs-18"></i> &nbsp; Export Backup</NavLink>
          </Menu.Item>
        </SubMenu> */}
        {/* <Menu.Item>
          <NavLink exact to="/e/settings" className="p-r-16-imp"><i className="las la-cog fs-18"></i> &nbsp; Settings</NavLink>
        </Menu.Item>
        <Menu.Item>
          <a href="http://blockims.innotechcloud.online/mobile-app-v1.apk" rel="noopener noreferrer">
            <i className="lab la-android fs-18"></i> &nbsp; Download APK
          </a>
        </Menu.Item> */}

        <Menu.Divider />
        <Menu.Item onClick={this.signOut} key={3}>
          <i className="las la-sign-out-alt fs-18 pos-relative top-1" />
          &nbsp; Sign Out</Menu.Item>
      </Menu>
    );
    const st = this.state;
    const store = this.props.stv;
    const stv_ad = this.props.stv.app_data;
    const dt = this.props.stv.ud;
    const profileImgPath = `${window.domainPathUMM}/uploads/user_profiles`;
    const profileImg = `${profileImgPath}/${dt.profileImage}`;
    const amounts = GetUserData() ? (store.ud.general_user_ref_id ? (GetUserData().amounts ? GetUserData().amounts : {}) : (GetUserData().adminAmountsCurrent ? GetUserData().adminAmountsCurrent : {})) : {};
    // console.log(amounts);
    const ticketNotificationDropDown = (
      <div className="header_icon_box right-top-element">
        <Tooltip placement="left" title="Ticket Notifications">
          <Dropdown trigger={['click']} placement="bottomLeft" onClick={() => this.makeTicketNotifySeen('ticket', store.notify_ticket_list)} arrow overlay={(
            <Menu key={'nt1'} className="notify-container">
              <Menu.Item className="heading-title" key={'st-0'}><div className="heading-content"><div><b>Ticket Notifications</b></div><div>Total ({Object.keys(store.notify_ticket_list).length})</div></div></Menu.Item>
              {Object.keys(store.notify_ticket_list).reverse().map((item, i) => {
                return (
                  <Menu.Item key={i}>
                    <button className="notify_block btn_to_link w-full" onClick={() => SaveArrLocalStorage(store.notify_ticket_list[item], store.ud.general_user_ref_id ? 'ticket' : 'adminTicket')}>
                      <div className="img"><Avatar src={`${profileImgPath}/${store.notify_ticket_list[item].user_id}_profileImage.png?k=${RandomAlphaNumber()}`} icon={<UserOutlined />} /></div>
                      <div className="content">
                        <div className="title">{store.notify_ticket_list[item].subject}</div>
                        <div className="message">{store.notify_ticket_list[item].inserted_date}, {store.notify_ticket_list[item].inserted_time}</div>
                      </div>
                    </button>
                    <button className="close_btn btn_to_link" onClick={() => this.deleteTicketNotification('ticket', store.notify_ticket_list, item)}><i className="las la-times" /></button>
                  </Menu.Item>
                )
              })}
            </Menu>
          )}>
            <Badge count={store.notify_ticket_count}><i className="las la-comment-alt"></i></Badge>
          </Dropdown>
        </Tooltip>
      </div>
    );
    return (
      <header className="header">
        <Row type="flex" justify="space-around" align="middle" gutter={0}>
          <Col lg={3} md={12} sm={8} xs={4}>
            <div className="header_logo">
              <img src={`${process.env.PUBLIC_URL}/img/${stv_ad.logo_h}`} alt="Logo" className="desktop-logo" />
              {/* <img src={`${process.env.PUBLIC_URL}/img/${stv_ad.logo_icon}`} alt="Logo" className="mobile-logo" /> */}
            </div>
          </Col>

          <Col className="header_right_col" lg={21} md={12} sm={16} xs={20}>


            {store.ud.general_user_ref_id ?
              <React.Fragment>
                <div className="amount-box-container">
                  <Tooltip placement="bottom" title="Refresh Amount Data">
                    <button type="button" className="header_amount btn_to_link" onClick={() => this.refreshUserAmount()}>
                      <span><SyncOutlined spin={st.userAmountLoader} className="p-0-imp" /> &nbsp;Refresh</span>
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Pending Sent Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><ExclamationCircleFilled className="napr" /> Sent Gifts:</span> ${amounts.sua}
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Approved Sent Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><CheckCircleFilled className="apr" /> Sent Gifts:</span> ${amounts.saa}
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Pending Received Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><ExclamationCircleFilled className="napr" /> Received Gifts:</span> ${amounts.rua}
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Approved Received Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><CheckCircleFilled className="apr" /> Received Gifts:</span> ${amounts.raa}
                    </button>
                  </Tooltip>
                </div>
              </React.Fragment>
              :
              <React.Fragment>
                <div className="amount-box-container">
                  <Tooltip placement="bottom" title="Current month">
                    <span className="fs-12"><em>Gift for month of {amounts && amounts.month}</em></span>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Refresh Amount Data">
                    <button type="button" className="header_amount btn_to_link" onClick={() => this.refreshAdminAmount()}>
                      <span><SyncOutlined spin={st.adminAmountLoader} className="p-0-imp" /> &nbsp;Refresh</span>
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Total Sent Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><ExclamationCircleFilled className="apr" /> Total Sent Gifts:</span> ${amounts && amounts.total}
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Total Pending Sent Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><ExclamationCircleFilled className="napr" /> Sent Gifts:</span> ${amounts && amounts.sua}
                    </button>
                  </Tooltip>
                  <Tooltip placement="bottom" title="Total Approved Sent Gifts">
                    <button type="button" className="header_amount btn_to_link">
                      <span><CheckCircleFilled className="apr" /> Sent Gifts:</span> ${amounts && amounts.saa}
                    </button>
                  </Tooltip>
                </div>
              </React.Fragment>
            }

            <div className="header_icon_box">


              {/* <div className="header_icon_box right-top-element p-r-0-imp">
                <Dropdown trigger={['click']} overlay={(
                  <Menu>
                    <div>This is demo</div>
                  </Menu>
                )} placement="bottomRight">
                  <Badge><i className="las la-envelope"></i></Badge>
                </Dropdown>
              </div> */}

              <div className="bell-icon right-top-element">
                <Tooltip placement="bottom" title="Gift Receive Notifications">
                  <Dropdown trigger={['click']} placement="bottomRight" onClick={() => this.makeTicketNotifySeen('gift', store.notify_gift_list)} arrow overlay={(
                    <Menu key={'nt1'} className="notify-container">
                      <Menu.Item className="heading-title" key={'st-0'}><div className="heading-content"><div><b>Gift Received Notifications</b></div><div>Total ({Object.keys(store.notify_gift_list).length})</div></div></Menu.Item>
                      {Object.keys(store.notify_gift_list).reverse().map((item, i) => {
                        return (
                          <Menu.Item key={i}>
                            <button className="notify_block btn_to_link w-full" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/e/giftReceived')}>
                              <div className="img"><Avatar src={`${profileImgPath}/${store.notify_gift_list[item].sender_id}_profileImage.png?k=${RandomAlphaNumber()}`} icon={<UserOutlined />} /></div>
                              <div className="content">
                                <div className="title">${store.notify_gift_list[item].amount} by {store.notify_gift_list[item].sender_name}</div>
                                <div className="message">{store.notify_gift_list[item].inserted_date}, {store.notify_gift_list[item].inserted_time}</div>
                              </div>
                            </button>
                            <button className="close_btn btn_to_link" onClick={() => this.deleteTicketNotification('gift', store.notify_gift_list, item)}><i className="las la-times" /></button>
                          </Menu.Item>
                        )
                      })}
                    </Menu>
                  )}>
                    <Badge count={store.notify_gift_count}><i className="las la-bell"></i></Badge>
                  </Dropdown>
                </Tooltip>
              </div>
            </div>
            <span className="ticket-header-element-mobile">{ticketNotificationDropDown}</span>
            <div className="header_avatar right-top-element">
              <Dropdown overlay={menu} placement="bottomRight">
                <span className="profile_dropdown">
                  <span className="content">
                    {!store.ud.general_user_ref_id && <span>{dt.role}</span>}
                    <span>{dt.first_name} {dt.last_name}</span>
                    {store.ud.general_user_ref_id && <span className="fs-12-imp">{dt.board_name}</span>}
                  </span>
                  <div className="avatar-circle-cus">
                    <Avatar src={profileImg} icon={<UserOutlined />} />
                  </div>
                  <span className="anticon-caret-down">&nbsp;&nbsp;</span>
                  {/* <i className="las la-angle-down"></i> */}
                  <CaretDownOutlined />
                </span>
              </Dropdown>
            </div>
            <span className="ticket-header-element-desktop">{ticketNotificationDropDown}</span>
            {/* <div className="header_icon_box right-top-element">
              <Tooltip placement="left" title="Ticket Notifications">
                <Dropdown trigger={['click']} placement="bottomLeft" onClick={() => this.makeTicketNotifySeen('ticket', store.notify_ticket_list)} arrow overlay={(
                  <Menu key={'nt1'} className="notify-container">
                    <Menu.Item className="heading-title" key={'st-0'}><div className="heading-content"><div><b>Ticket Notifications</b></div><div>Total ({Object.keys(store.notify_ticket_list).length})</div></div></Menu.Item>
                    {Object.keys(store.notify_ticket_list).reverse().map((item, i) => {
                      return (
                        <Menu.Item key={i}>
                          <button className="notify_block btn_to_link w-full" onClick={() => SaveArrLocalStorage(store.notify_ticket_list[item], store.ud.general_user_ref_id ? 'ticket' : 'adminTicket')}>
                            <div className="img"><Avatar src={`${profileImgPath}/${store.notify_ticket_list[item].user_id}_profileImage.png?k=${RandomAlphaNumber()}`} icon={<UserOutlined />} /></div>
                            <div className="content">
                              <div className="title">{store.notify_ticket_list[item].subject}</div>
                              <div className="message">{store.notify_ticket_list[item].inserted_date}, {store.notify_ticket_list[item].inserted_time}</div>
                            </div>
                          </button>
                          <button className="close_btn btn_to_link" onClick={() => this.deleteTicketNotification('ticket', store.notify_ticket_list, item)}><i className="las la-times" /></button>
                        </Menu.Item>
                      )
                    })}
                  </Menu>
                )}>
                  <Badge count={store.notify_ticket_count}><i className="las la-comment-alt"></i></Badge>
                </Dropdown>
              </Tooltip>
            </div> */}
          </Col>
        </Row>
      </header>
    );//End return
  }//End render
  componentDidMount() {
    if (GetUserData()) {
      //Get Ticket Notifications
      let docName = GetUserData().general_user_ref_id ? GetUserData().id : 'admin';
      // console.log(docName);
      FireStore.collection('ticket').doc(docName).onSnapshot(res => {
        if (res.exists) {
          res = res.data();
          let count = 0;
          Object.keys(res).forEach(item => { if (!res[item].seen) { count = count + 1; } })
          this.props.post_stv('notify_ticket_list', res);
          this.props.post_stv('notify_ticket_count', count);
        }//End if condition
      }, (error) => { console.log('Error!', error); });

      //Get Gift Received Notifications
      if (GetUserData().general_user_ref_id) {
        FireStore.collection('gift').doc(GetUserData().id).onSnapshot(res => {
          if (res.exists) {
            res = res.data();
            let count = 0;
            Object.keys(res).forEach(item => { if (!res[item].seen) { count = count + 1; } })
            this.props.post_stv('notify_gift_list', res);
            this.props.post_stv('notify_gift_count', count);
          }//End if condition
        }, (error) => { console.log('Error!', error); });
      }//End if condition

    }//End if condition
  }//End componentDidMount
}//End class

export default connect(StoreGet, StorePost)(withRouter(Header));