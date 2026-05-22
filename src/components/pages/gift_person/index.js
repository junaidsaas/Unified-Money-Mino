import React, { Component } from 'react'
import PageTitle from '../mutual/pageTitle';
import { HTTP } from '../../services';
import { Row, Col, Skeleton } from 'antd';
import { UserOutlined, PhoneOutlined, MailOutlined, DatabaseOutlined, LineChartOutlined, DollarOutlined, UserAddOutlined, DollarCircleOutlined, LoginOutlined, IssuesCloseOutlined } from '@ant-design/icons';
import './styles.less';

class GiftPerson extends Component {
  state = {
    loader: false,
    data: {},
  }
  render() {
    const dt = this.state.data;
    const st = this.state;
    return (
      <React.Fragment>
        <div className="container">
          <PageTitle
            titleIcon="las la-gift"
            titleSpan="Gift"
            titleHeading="Person"
            // titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
            titleDesc="Some details of your current or last gift person of current level."
            breadcrumb={[{ label: 'Overview' }]}
          />
          {/* </div> */}

          {/* <br /> */}
          <hr className="hr-1" />
          <br />


          {/* <div className="container"> */}
          <div className="gift_person_container">
            {/* {!dt.first_name && <div className="no_data"><div><h2>No gift person available yet!</h2><p>Please check back later</p></div></div>} */}
            <Row gutter={25}>
              <Col lg={8} md={12} sm={24} xs={24} className="col-first">
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader &&
                  <React.Fragment>
                    <div className="flex-l">
                      <div className="icon"><UserOutlined /></div>
                      <div>
                        <label>Full Name:</label>
                        <div className="value">{dt.first_name ? (dt.first_name + ' ' + dt.last_name) : '-'} </div>
                      </div>
                    </div><br />
                  </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><DatabaseOutlined /></div>
                    <div>
                      <label>Board Name:</label>
                      <div className="value">{dt.board_name ? dt.board_name : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><MailOutlined /></div>
                    <div>
                      <label>Email Address:</label>
                      <div className="value">{dt.email ? dt.email : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><DollarOutlined /></div>
                    <div>
                      <label>Cash App Code:</label>
                      <div className="value">{dt.cash_app_code ? dt.cash_app_code : '-'}</div>
                    </div>
                  </div>
                </React.Fragment>
                }
              </Col>
              <Col lg={8} md={12} sm={24} xs={24} className="col-second">
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><LoginOutlined /></div>
                    <div>
                      <label>Username:</label>
                      <div className="value">{dt.username ? dt.username : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><LineChartOutlined /></div>
                    <div>
                      <label>Current Level:</label>
                      <div className="value">{dt.current_level ? 'Level ' + dt.current_level : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><IssuesCloseOutlined /></div>
                    <div>
                      <label>Current Status:</label>
                      <div className="value">{dt.status ? dt.status : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><MailOutlined /></div>
                    <div>
                      <label>Paypal Email:</label>
                      <div className="value">{dt.paypal_email ? dt.paypal_email : '-'}</div>
                    </div>
                  </div>
                </React.Fragment>
                }
                {/* {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><GlobalOutlined /></div>
                    <div>
                      <label>Country:</label>
                      <div className="value">{dt.country_name ? dt.country_name : '-'}</div>
                    </div>
                  </div>
                </React.Fragment>
                } */}
              </Col>
              <Col lg={8} md={24} sm={24} xs={24}>
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><UserAddOutlined /></div>
                    <div>
                      <label>Sponsor Name:</label>
                      <div className="value">{dt.sponsor_name ? dt.sponsor_name : '-'}</div>
                    </div>
                  </div>
                  <br />
                </React.Fragment>}
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader &&
                  <React.Fragment>
                    <div className="flex-l">
                      <div className="icon"><PhoneOutlined /></div>
                      <div>
                        <label>Mobile Number:</label>
                        <div className="value">{dt.contact_number ? dt.contact_number : '-'}</div>
                      </div>
                    </div><br />
                  </React.Fragment>
                }
                {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><DollarCircleOutlined /></div>
                    <div>
                      <label>Payment Method:</label>
                      <div className="value">{dt.payment_method ? dt.payment_method : '-'}</div>
                    </div>
                  </div>
                </React.Fragment>
                }

                {/* {st.loader && <Skeleton avatar paragraph={{ rows: 1 }} active={st.loader} size="small" />}
                {/* {!st.loader && <React.Fragment>
                  <div className="flex-l">
                    <div className="icon"><MailOutlined /></div>
                    <div>
                      <label>
                        <Tooltip placement="top" title={'Click to show or hide'}>
                          <button className="btn_to_link pos-relative" onClick={() => this.setState({ toggle: !st.toggle })}>{dt.toggle && dt.toggle.buttonText} &nbsp;<i className={`fs-22 pos-absolute top--1 las la-toggle-${st.toggle ? 'on' : 'off'}`} /></button>
                        </Tooltip>
                      </label>
                      <div className="value">{(dt.toggle && st.toggle) ? dt.toggle.collapseText : '-'}</div>
                    </div>
                  </div>
                </React.Fragment>
                } */}

              </Col>
            </Row>
          </div>
        </div>

      </React.Fragment>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('post', '/gift/get/giftPerson').then(res => {
      // console.log(res.data);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default GiftPerson;