import React, { Component } from 'react';
import { Row, Col, Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import './style.css';

class PageTitle extends Component {

  breadcrumbData = (data) => {
    return data.map((item, i) => {
      return (
        (item.link ?
          <Breadcrumb.Item href={`#/e/${item.link}`} key={i}>
            {item.icon && item.icon}
            {item.iconLas && <i className={"pageTitleLasIcon " + item.iconLas} />}
            <span>{item.label}</span>
          </Breadcrumb.Item>
          :
          <Breadcrumb.Item key={i}>
            {item.icon && item.icon}
            {item.iconLas && <i className={"pageTitleLasIcon " + item.iconLas} />}
            <span>{item.label}</span>
          </Breadcrumb.Item>
        )//End item.link condition
      )//End return
    });
  }//End function


  render() {
    const data = this.props;
    return (
      <Row>
        <Col lg={12} md={12} sm={24} xs={24}>
          <h3 className="pageTitle p-b-10"><i className={data.titleIcon} /> <span>{data.titleSpan}</span> {data.titleHeading}</h3>
          {/* <p className="fs-14">{data.titleDesc}</p> */}
        </Col>
        <Col lg={12} md={12} sm={24} xs={24}>
          {(data.breadcrumb && data.breadcrumb.length > 0) &&
            <div className="breadcrumb m-t-14-imp">
              <Breadcrumb>
                <Breadcrumb.Item href="#/e/overview">
                  <HomeOutlined />
                </Breadcrumb.Item>
                {this.breadcrumbData(data.breadcrumb)}
              </Breadcrumb>
            </div>
          }

        </Col>
      </Row>
    );
  }
}

export default PageTitle;