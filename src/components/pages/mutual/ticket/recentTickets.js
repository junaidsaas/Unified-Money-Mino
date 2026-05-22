import React, { Component } from 'react'
import { Empty } from 'antd';
import { HTTP, SaveArrLocalStorage } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';
import './styles.less';

class RecentTickets extends Component {
  state = {
    getLoader: false,
    data: [],
  }

  getData = () => {
    this.setState({ getLoader: true });
    HTTP('get', '/ticket/get/').then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    })//End http service
  }//End handleSubmit

  render() {
    const st = this.state;
    return (
      <div>
        <div className="container recent-box">
          <h3>Your Recent Tickets</h3>
          <ScreenLoader active={st.getLoader}>
            {(st.getLoader && st.data.length === 0) && <div className="h-305"></div>}
            {(!st.getLoader && st.data.length === 0) && <div className="p-t-88 p-b-88"><Empty /></div>}
            {st.data.map((item, i) => {
              return (
                <button key={i} className="list btn_to_link" onClick={() => SaveArrLocalStorage(item, "ticket")}>
                  <div className="list-body">#{item.ref_number} - {item.subject}</div>
                  <div className="list-footer"><div>{item.status}</div><div>{item.inserted_date}</div></div>
                </button>
              )
            })}
          </ScreenLoader>
        </div>

      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.getData();
  }//End componentDidMount
}//End class
export default RecentTickets;