import React, { Component } from 'react';
import { connect } from 'react-redux';
// import { Row, Col } from 'antd';
import { GetCurrentYear } from '../../services';
import StoreGet from '../../../store/get';

import './styles.css';

class Footer extends Component {
  render() {
    const stv_ad = this.props.stv.app_data;
    const stv_br = this.props.stv.brand;
    const theme = this.props.theme;
    return (
      <footer className="footer-bar">
        <span className={theme === 'white' ? 'white' : ''}>
          {/* <Row type="flex" justify="space-around" align="middle">
            <Col lg={12} md={12} sm={24} xs={24} className="text-center-md bottom-md-space">
              Version {stv_ad.version} | &copy; {GetCurrentYear()} {stv_ad.app_name}, All Rights Reserved.
              </Col>
            <Col lg={12} md={12} sm={24} xs={24} className="text-right text-center-md">
              Developed by &nbsp; <a href={stv_br.url} rel="noopener noreferrer" target="_blank"><img src={`${process.env.PUBLIC_URL}/img/${theme === 'white' ? stv_br.logo_w : stv_br.logo}`} width="100px" alt="Logo" /></a>
            </Col>
          </Row> */}

          <div className="text-center p-t-10 p-b-5">
            {/* Copyright &copy; {GetCurrentYear()} {stv_ad.app_name} – All Rights Reserved. | Developed by WEBO Software Solutions */}
            {/* <div className="p-b-5">A COMMUNITY UNIFIED IN BRINGING ABOUT FINANCIAL FREEDOM</div> */}
            <span className="hide-on-mobile">Copyright</span> &copy; {GetCurrentYear()} {stv_ad.app_name} – All Rights Reserved.<br />
            Developed by: <a href={stv_br.url} rel="noopener noreferrer" target="_blank" className="fw-500">{stv_br.name}</a>
          </div>
        </span>
      </footer>
    );
  }
}

export default connect(StoreGet)(Footer);