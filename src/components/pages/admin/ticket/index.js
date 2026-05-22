import React, { Component } from 'react'
import { Row, Col } from 'antd';
import RecentTickets from '../../mutual/ticket/recentTickets';
import Conversation from '../../mutual/ticket/conversation';
import { LoadArrLocalStorage } from '../../../services';
import './styles.less';


class AdminTicket extends Component {
  state = {
    data: {}
  }

  render() {
    const st = this.state;
    return (
      <div className="ticket-container">
        <Row gutter={25} className="main-row">
          <Col lg={5} md={9} sm={24} xs={24}>
            <div className="container box-info">
              <h3><i className="las la-hashtag" /> Ticket Number</h3>
              <div className="data">
                {st.data.ref_number}
              </div>
            </div>
            {/* <div className="container box-info">
              <h3><i className="las la-ticket-alt" /> Open New Ticket</h3>
              <div className="data">
                <Button type="dashed" className="w-full" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/e/ticketForm')}>Open</Button>
              </div>
            </div> */}
            <RecentTickets />
          </Col>
          <Col lg={19} md={15} sm={24} xs={24} className="view-padding-bottom-767-15">
            <Conversation data={st.data} />
          </Col>
        </Row>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    let data = this.props.match.params.data;
    this.setState({ data: LoadArrLocalStorage(data) });
  }//End componentDidMount
  componentDidUpdate(np) {
    if (np.match.params.data !== this.props.match.params.data) {
      let data = this.props.match.params.data;
      this.setState({ data: LoadArrLocalStorage(data) });
    }//End if condition
  }
}//End class
export default AdminTicket;