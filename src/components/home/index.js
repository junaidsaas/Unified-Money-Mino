import React, { Component } from 'react';
import Routes from '../routes';
import { Layout } from 'antd';
import Header from './header';
import Footer from './footer';
import SiderMenu from './sidebar';
import SendGiftBar from '../pages/mutual/sendGiftBar';
import InfoBarGeneral from '../pages/mutual/infoBarGeneral';
const { Content } = Layout;


class MainApp extends Component {
  render() {
    return (
      <Layout className="custom-side-nav">
        <Header />
        <Layout>
          <SiderMenu />
          <Layout id="scroll-style-1">
            <Content className="app-content">
              <div>
                <SendGiftBar />
                <InfoBarGeneral />
                <Routes />
              </div>
              <Footer />
            </Content>
          </Layout>
        </Layout>
      </Layout>
    );//End return
  }//End render
}//End class

export default MainApp;