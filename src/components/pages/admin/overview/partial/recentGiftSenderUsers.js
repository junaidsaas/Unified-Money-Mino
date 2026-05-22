import React, { Component } from 'react'
import { List, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { HTTP } from '../../../../services';
import ScreenLoader from '../../../../externalComponents/screen-loader';

class RecentGiftSenderUsers extends Component {
  state = {
    loader: false,
    data: [],
  }
  render() {
    return (
      <div className="box m-t-15">
        <h3 className="current_label_sub_heading">Recent Gift Sender Users</h3>
        <hr className="hr-1" />
        <ScreenLoader active={this.state.loader}>
          <List
            itemLayout="horizontal"
            dataSource={this.state.data}
            renderItem={item => (
              <List.Item>
                <List.Item.Meta
                  avatar={<Avatar src={item.profileImage} icon={<UserOutlined />} />}
                  title={item.name}
                  description={
                    <div className="flex-sb-m">
                      <span>{item.board_name}</span>
                      <span className="fs-11">{item.sent_date}</span>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        </ScreenLoader>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('get', '/adminDashboard/get/gecentGiftSenderUsers').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default RecentGiftSenderUsers;