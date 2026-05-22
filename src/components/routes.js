import React, { Component } from "react";
import { withRouter } from "react-router";
import Loadable from 'react-loadable';
import { HashRouter, Route, Switch } from "react-router-dom";
import ScrollToTop from 'react-router-scroll-top'

import { connect } from 'react-redux';
import StoreGet from '../store/get';
import StorePost from '../store/post';

//Services Import
import { GetUserData, GetUserSetting } from './services';

//Importing Custom Components
import ScreenLoader from './externalComponents/screen-loader';
import SessionExpiredLoginScreen from './externalComponents/antd-session-expired-login-screen';


//Importing with loader
function Loading({ error }) { if (error) { console.log(error); return 'Oh nooess!'; } else { return <ScreenLoader loaderType="jellyBox" bgc="black" active={true} color="#fff" tip="Preparing Application" />; } }//End function

//Importing Pages
const Overview = Loadable({ loader: () => import(/*webpackChunkName: 'overview'*/'./pages/overview'), loading: Loading });
const _404 = Loadable({ loader: () => import('./pages/404/404'), loading: Loading });

const GiftPerson = Loadable({ loader: () => import('./pages/gift_person'), loading: Loading });
const ReferralUsers = Loadable({ loader: () => import('./pages/referral_users'), loading: Loading });
const TreeChart = Loadable({ loader: () => import('./pages/tree_chart'), loading: Loading });
// const Reports = Loadable({ loader: () => import('./pages/reports'), loading: Loading });
const GiftReceived = Loadable({ loader: () => import('./pages/gift_received'), loading: Loading });
const GiftSent = Loadable({ loader: () => import('./pages/gift_sent'), loading: Loading });
const TicketForm = Loadable({ loader: () => import('./pages/ticket/form'), loading: Loading });
const TicketLog = Loadable({ loader: () => import('./pages/ticket/log'), loading: Loading });
const Ticket = Loadable({ loader: () => import('./pages/ticket'), loading: Loading });

const UserProfile = Loadable({ loader: () => import('./pages/profile'), loading: Loading });
const ResetPassword = Loadable({ loader: () => import('./pages/reset_password'), loading: Loading });

{/*Admin Imports*/ }
const AdminOverview = Loadable({ loader: () => import('./pages/admin/overview'), loading: Loading });
const AdminGiftSummary = Loadable({ loader: () => import('./pages/admin/gift'), loading: Loading });
const AdminAllUser = Loadable({ loader: () => import('./pages/admin/users'), loading: Loading });
const AdminProfile = Loadable({ loader: () => import('./pages/admin/profile'), loading: Loading });
const AdminTicket = Loadable({ loader: () => import('./pages/admin/ticket'), loading: Loading });
const AdminTicketLog = Loadable({ loader: () => import('./pages/admin/ticket/log'), loading: Loading });


class Routes extends Component {

  componentDidMount() {
    if (!localStorage.getItem(window.appLocalStorage)) {
      this.props.history.push(process.env.PUBLIC_URL + '/login');
    } else {
      let getUserData = GetUserData();
      if (!getUserData) {
        this.props.history.push(process.env.PUBLIC_URL + '/login');
        return false;
      }//End if condition
      this.props.post_stv('ud', GetUserData());
      this.props.post_stv('st', GetUserSetting());
      //console.log(GetUserData());
    }//End if condition
    this.interval = setInterval(() => {
      if (!localStorage.getItem(window.appLocalStorage)) {
        clearInterval(this.interval);
        this.props.history.push(process.env.PUBLIC_URL + '/login');
      }//End if condition
      if (window.sessionExpire === true) {
        this.props.post_stv('showLoginScreen', true);
      } else {
        this.props.post_stv('showLoginScreen', false);
      }//End if condition
    }, 1000);
  }//End componentDidMount

  render() {
    const adminUser = !this.props.stv.ud.general_user_ref_id ? true : false;
    return (
      <div>
        <SessionExpiredLoginScreen show={this.props.stv.showLoginScreen} />
        <HashRouter>
          <div>
            <header>
              {/* Header */}
            </header>
            <div className="app-container">
              <ScrollToTop>
                <Switch>
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/`} component={Overview} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/overview`} component={Overview} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/giftPerson`} component={GiftPerson} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/referralUsers`} component={ReferralUsers} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/treeChart`} component={TreeChart} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/giftSent`} component={GiftSent} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/giftReceived`} component={GiftReceived} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/ticketForm`} component={TicketForm} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/ticketLog`} component={TicketLog} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/ticket/:data`} component={Ticket} />}
                  {!adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/userProfile`} component={UserProfile} />}
                  {/* Admin Routes*/}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/`} component={AdminOverview} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/dashboard`} component={AdminOverview} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/giftSummary`} component={AdminGiftSummary} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/allUsers`} component={AdminAllUser} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/allUsers/:boardUrlName`} component={AdminAllUser} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/adminProfile`} component={AdminProfile} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/adminTicket/:data`} component={AdminTicket} />}
                  {adminUser && <Route exact path={`${process.env.PUBLIC_URL}/e/adminTicketLog`} component={AdminTicketLog} />}
                  <Route exact path={`${process.env.PUBLIC_URL}/e/resetPassword`} component={ResetPassword} />
                  <Route path={`${process.env.PUBLIC_URL}/e/*`} component={_404}></Route>
                </Switch>
              </ScrollToTop>
            </div>
            {/* Footer */}
          </div>
        </HashRouter>
      </div>
    )//End render
  }//End Render
}//End class

export default connect(StoreGet, StorePost)(withRouter(Routes));
