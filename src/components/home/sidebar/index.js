import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { Layout, Menu, Button, Modal } from 'antd';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import { CopyData, HTTP, GetUserData } from '../../services';
import ScreenLoader from '../../externalComponents/screen-loader';
import $ from 'jquery';
import './styles.less';

const { Sider } = Layout;
const { SubMenu } = Menu;

class SiderMenu extends Component {

  state = {
    collapsed: true,
    colapseIcon: 'angle-left',
    referralModalView: false,
    refLinkGenerateLoader: false,
    // adminUser: !this.props.stv.ud.general_user_ref_id ? true : false,
    refLink: '',
    menuArr: [
      {
        key: 1,
        link: 'overview',
        icon: 'home',
        label: 'Dashboard',
        disabledOnStart: true,
      },
      {
        key: 2,
        link: 'giftPerson',
        icon: 'gift',
        label: 'Gift Person',
        disabledOnStart: true,
      },
      {
        key: 3,
        link: 'treeChart',
        icon: 'sitemap',
        label: 'Tree Chart',
        disabledOnStart: true,
        // submenu: [
        //   {
        //     key: 3.1,
        //     link: 'board',
        //     icon: 'money-bill',
        //     label: '$5 Level',
        //   }
        // ]
      },
      {
        key: 4,
        link: 'referralUsers',
        icon: 'users-cog',
        label: 'Referral Users',
        disabledOnStart: true,
      },
      // {
      //   key: 5,
      //   link: 'giftReceived',
      //   icon: 'dolly-flatbed',
      //   label: 'Gift Received',
      // },
      {
        key: 6,
        link: 'gift',
        icon: 'file-invoice',
        label: 'Gift',
        disabledOnStart: true,
        submenu: [
          {
            key: 6.1,
            link: 'giftSent',
            icon: 'dolly',
            label: 'Gift Sent',
            disabledOnStart: true,
          },
          {
            key: 6.2,
            link: 'giftReceived',
            icon: 'dolly-flatbed',
            label: 'Gift Received',
            disabledOnStart: true,
          },
        ]
      },
      {
        key: 7,
        link: 'ticket',
        icon: 'comment',
        label: 'Support Ticket',
        submenu: [
          {
            key: 7.1,
            link: 'ticketForm',
            icon: 'comment-dots',
            label: 'Open Ticket',
          },
          {
            key: 7.2,
            link: 'ticketLog',
            icon: 'ticket-alt',
            label: 'My Tickets',
          },
        ]
      }
    ],
    adminMenuArr: [
      {
        key: 1,
        link: 'dashboard',
        icon: 'home',
        label: 'Dashboard',
      },
      {
        key: 2,
        icon: 'users',
        label: 'Users'
      },
      {
        key: 3,
        link: 'giftSummary',
        icon: 'gift',
        label: 'Gifts Summary',
      },
      {
        key: 4,
        link: 'adminTicketLog',
        icon: 'comment',
        label: 'Support Ticket',
      }
    ]
  };
  toggle = () => {
    this.setState({ collapsed: !this.state.collapsed, });
    $('.toggleIconContainer').toggleClass('sideToggleActive');
  };
  toggleMobile = () => {
    if ($(window).width() < 476) {
      this.setState({ collapsed: !this.state.collapsed, });
      $('.toggleIconContainer').toggleClass('sideToggleActive');
    }
  }//End function
  // toggleToHide = () => {

  //   $('.sider').toggleClass('siderToCollapse');
  //   $('.toggleIconContainer').toggleClass('sideToggleActive');

  //   if (this.state.colapseIcon === 'angle-left') {
  //     this.setState({ colapseIcon: 'angle-right' });
  //   } else {
  //     this.setState({ colapseIcon: 'angle-left' });
  //   }//End if condition

  // };
  // showDrawer = () => { this.setState({ visible: true, }); };
  // onClose = () => { this.setState({ visible: false, }); };

  generateRefLink = () => {
    this.setState({ refLinkGenerateLoader: true, referralModalView: true });
    HTTP('get', '/refLink/get/').then(res => {
      this.setState({ refLinkGenerateLoader: false });
      if (!res) { return false; }//End if condition
      this.setState({ refLink: res.data });
    })//End http service
  }//End function

  showMenu = () => {
    let menuArr = [];
    //If it general user
    if (this.props.stv.ud.general_user_ref_id) {
      menuArr = this.state.menuArr;
    } else {
      var menu = this.state.adminMenuArr;
      var boardList = (GetUserData() && GetUserData().board_list) ? GetUserData().board_list : [];
      // console.log(GetUserData().board_list);

      menu[1]['submenu'] = [{
        key: 2.1,
        link: 'allUsers',
        icon: 'user',
        label: 'All Users',
      }];
      boardList.map((item, i) => {
        menu[1]['submenu'].push({
          key: '2.' + (i + 2),
          link: 'allUsers/' + item.urlName,
          icon: 'comment-dollar',
          label: item.name,
        })
      })

      menuArr = menu;
    }//End if condition


    return menuArr.map(item => {
      var disabledOnStart = (this.props.stv.ud.current_level === '1' && this.props.stv.ud.rec_btn_toggle_at_bar !== 'true') ? 'disabled-on-start' : '';

      return (
        item.submenu ?
          <SubMenu key={item.key} icon={<i className={`las la-${item.icon}`} />} title={item.label} disabled={item.disabledOnStart && disabledOnStart} className={item.disabledOnStart ? disabledOnStart : ''}>
            {item.submenu.map(i => {
              return (
                <Menu.Item key={i.key} icon={i.icon ? <i className={`las la-${i.icon}`} /> : ''} disabled={item.disabledOnStart && disabledOnStart} className={item.disabledOnStart ? disabledOnStart : ''}>
                  <NavLink exact to={`/e/${i.link}`}>
                    {i.label}
                  </NavLink>
                </Menu.Item>
              )
            })}
          </SubMenu>
          :
          <Menu.Item key={item.key} icon={<i className={`las la-${item.icon}`} />} disabled={item.disabledOnStart && disabledOnStart} className={item.disabledOnStart ? disabledOnStart : ''}>
            <NavLink exact to={`/e/${item.link}`}>
              <span>{item.label}</span>
            </NavLink>
          </Menu.Item>
      )//End return
    })//End map
  }//End function

  render() {
    const st = this.state;
    const ud = this.props.stv.ud;
    // console.log(ud);
    return (
      <React.Fragment>
        {/* <div className="mobile-drawer-mask">asdf</div> */}
        <span className="toggleIconContainer" >
          {/* <i className={`toggleIcon las la-${this.state.colapseIcon}`} onClick={this.toggleToHide} />              <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}
          <i className={`siderMenuTrigger trigger-desktop las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} />
          <i className="siderMenuTrigger trigger-mobile las la-bars" onClick={this.toggle} />
        </span>
        <Sider theme="light" className="sider" id="scroll-style-3" trigger={null} collapsible collapsed={this.state.collapsed}>

          <div className="flexTopBottom">

            <div className="text-center">
              {!ud.general_user_ref_id ? <div className="h-21"></div> : <Button type="primary" className={`m-b-20 m-t-30 ${st.collapsed ? 'w-50-per p-0-imp p-t-3-imp' : 'w-80-per'}`} onClick={() => this.generateRefLink()}>{st.collapsed ? <i className="las la-link" /> : <span><i className="las la-link pos-relative top-1" /> Referral Link</span>}</Button>}
              {/* <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}

              {/* <div className={(ud.current_level === '1' && ud.rec_btn_toggle_at_bar !== 'true') ? 'disabled-on-start' : ''}> */}
              {/* <div className="disabled-on-start"> */}
              <Menu theme="light" mode="inline" onClick={() => this.toggleMobile()}>{this.showMenu()}</Menu>
              {/* </div> */}

            </div>

            {/* <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}
            {/* <div>
              <i className="siderMenuTrigger las la-search" onClick={this.showDrawer} />
              <a href={stv_d.url} target="_blank" rel="noopener noreferrer">
                <img className="brand-icon" src={`${process.env.PUBLIC_URL}/img/${stv_d.icon}`} alt="Logo" />
              </a>
            </div> */}
          </div>
        </Sider>

        <Modal
          title={<span><i className="las la-link" /> Referral Link</span>}
          visible={st.referralModalView}
          onOk={() => CopyData('refLink', 'Link Copied')}
          okText="Copy"
          onCancel={() => this.setState({ referralModalView: false })}
        >
          <ScreenLoader active={st.refLinkGenerateLoader} inline={true}>
            <input id="refLink" className="refLinkInput" readOnly={true} defaultValue={st.refLink} />
          </ScreenLoader>
        </Modal>

      </React.Fragment >
    );
  }
}

export default connect(StoreGet)(SiderMenu);