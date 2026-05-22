import React, { Component } from 'react';
import { Fade } from "react-awesome-reveal";
import { Row, Col } from 'antd';
// import PieChart from './partial/pieChart';
// import LineChart from './partial/lineChart';
import RecentRegisteredUsers from './partial/recentRegisteredUsers';
import RecentGiftSenderUsers from './partial/recentGiftSenderUsers';
import BoxWidget from './partial/boxWidgets';
// import { GetUserData } from '../../../services';

import { HTTP } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';

import './style.less';

class Overview extends Component {
  state = {
    loader: false,
    data: [],
  }
  render() {
    const st = this.state;
    const dt = this.state.data;
    // const amounts = GetUserData().amounts;
    return (
      <Fade bottom>
        <div className="overview-container">
          <Row gutter={15}>
            <Col lg={16} md={16} sm={24} xs={24}>
              <Row gutter={15}>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-991">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget label="Total Users" subLabel="All general users" amount={<span><i className="la la-users" /> {dt.totalUsers}</span>} /></ScreenLoader>
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-991">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget label="Total Active Users" subLabel="All active users" amount={<span><i className="la la-user-check" /> {dt.totalActiveUsers}</span>} /></ScreenLoader>
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-576-15">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget label="Total In Active User" subLabel="All in active users" amount={<span><i className="la la-user-cog" /> {dt.totalInActiveUsers}</span>} /></ScreenLoader>
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} >
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget label="Total Deleted User" subLabel="All deleted users" amount={<span><i className="la la-user-times" /> {dt.totalDeletedUsers}</span>} /></ScreenLoader>
                </Col>
              </Row>
              <Row gutter={15}>
                <Col lg={12} md={12} sm={24} xs={24} >
                  <RecentRegisteredUsers />
                </Col>
                <Col lg={12} md={12} sm={24} xs={24} >
                  <RecentGiftSenderUsers />
                </Col>
              </Row>
            </Col>
            <Col lg={8} md={8} sm={24} xs={24}>
              {/* <div className="box">
              <PieChart refData={(a, b, c) => this.setState({ totalDirectRef: a, totalInDirectRef: b, boardName: c })} />
              </div> */}
              <Row gutter={15}>
                <Col lg={24} md={24} sm={24} xs={24} className="c-wite m-b-15">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget gradientClass="success-gred-box" glassClass="glass-bg" label="Total Replied Tickets" subLabel="All replied by admin" amount={<span><i className="la la-check-circle" /> {dt.totalRepliedTickets}</span>} /></ScreenLoader>
                </Col>
                <Col lg={24} md={24} sm={24} xs={24} className="c-wite m-b-15">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget gradientClass="active-gred-box" glassClass="glass-bg" label="Total Remain Tickets" subLabel="All remain questions" amount={<span><i className="la la-exclamation-circle" /> {dt.totalRemainedTickets}</span>} /></ScreenLoader>
                </Col>
              </Row>
              <Row gutter={15} className="ticket-boxes">
                <Col lg={12} md={24} sm={24} xs={24} className="view-padding-bottom-991">
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget gradientClass="close-gred-box" glassClass="glass-bg" label="Total Closed Tickets" subLabel="All closed tickets" amount={<span><i className="la la-times-circle" /> {dt.totalClosedTickets}</span>} /></ScreenLoader>
                </Col>
                <Col lg={12} md={24} sm={24} xs={24}>
                  <ScreenLoader active={st.loader} inline={true}><BoxWidget label="Total User Tickets" subLabel="All tickets by users" amount={<span><i className="las la-ticket-alt" /> {dt.totalTickets}</span>} /></ScreenLoader>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </Fade>
    )//End Return statement
  }//end End Render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('get', '/adminDashboard/get/userAndTicketCount').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default Overview;