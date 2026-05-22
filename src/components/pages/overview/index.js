import React, { Component } from 'react';
import { Fade } from "react-awesome-reveal";
import { Row, Col } from 'antd';
import PieChart from './partial/pieChart';
import LineChart from './partial/lineChart';
import BoxWidget from './partial/boxWidgets';
import { GetUserData } from '../../services';

import './style.less';

class Overview extends Component {
  state = {
    totalDirectRef: 0,
    totalInDirectRef: 0,
    boardName: ''
  }
  render() {
    const st = this.state;
    const amounts = (GetUserData() && GetUserData().amounts) ? GetUserData().amounts : {};
    return (
      <Fade bottom>
        <div className="overview-container">
          <Row gutter={15}>
            <Col lg={8} md={10} sm={11} xs={24}>
              <div className="box"><PieChart refData={(a, b, c) => this.setState({ totalDirectRef: a, totalInDirectRef: b, boardName: c })} /></div>
              <Row gutter={15} className="m-t-15">
                {/* <Col lg={12} md={12} sm={12} xs={24}>
                  <BoxWidget label="Indirect Referral" subLabel={<span>Indirect referral <br/>users</span>} amount={st.totalInDirectRef} />
                </Col> */}
                <Col lg={24} md={24} sm={24} xs={24} className="c-wite view-padding-bottom-767-15">
                  <BoxWidget gradientClass="success-gred-box" glassClass="glass-bg" label="Board Name" subLabel={<span>Total Direct Referral <strong>{st.totalDirectRef}</strong><br />Total Indirect Referral <strong>{st.totalInDirectRef}</strong> </span>} amount={<span className="fs-26">{st.boardName}</span>} />
                </Col>
              </Row>
            </Col>
            <Col lg={16} md={14} sm={13} xs={24}>
              <Row gutter={15}>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-991">
                  <BoxWidget label="Pending Sent" subLabel="Approved Received" amount={'$' + amounts.sua} arrow="down" />
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-991">
                  <BoxWidget label="Approved Sent" subLabel="Approved Received" amount={'$' + amounts.saa} arrow="down" />
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} className="view-padding-bottom-576-15">
                  <BoxWidget label="Pending Received" subLabel="Approved Received" amount={'$' + amounts.rua} arrow="up" />
                </Col>
                <Col lg={6} md={12} sm={12} xs={24} className="c-wite">
                  <BoxWidget gradientClass="active-gred-box" glassClass="glass-bg" label="Approved Received" subLabel="Approved Received" amount={'$' + amounts.raa} arrow="up" />
                </Col>
              </Row>
              <div className="box m-t-15">
                <LineChart />
              </div>
            </Col>
          </Row>
        </div>
      </Fade>
    )//End Return statement
  }//end End Render
}//End class
export default Overview;