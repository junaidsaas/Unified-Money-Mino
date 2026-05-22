import React, { Component } from 'react'
import { Button, Collapse, message, Avatar, Badge } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { HTTP, InsertRowInList } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';
import { TicketConNotify } from '../../../services/fireStoreServices';
import './styles.less';

const { Panel } = Collapse;

class Conversation extends Component {
  state = {
    loader: false,
    getLoader: false,
    message: '',
    data: {},
    resetCollapse: false,
    conversationData: [],
    currentStatus: '',
    ticket_owner_ref_id: ''
  }

  submitReply = () => {
    if (!this.state.message) { message.error("Please type some message"); return false; }
    this.setState({ loader: true });
    let data = { ticket_ref_id: this.state.data.id, message: this.state.message }
    let messageA = data.message;
    HTTP('post', '/ticket/post/reply', data).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }

      let data = this.state.data;

      this.setState({ conversationData: InsertRowInList(res.data, this.state.conversationData), data: data });
      // console.log(res.data);
      this.setState({ message: '', resetCollapse: true, currentStatus: '' }, () => {
        this.setState({ resetCollapse: false });
        TicketConNotify({ id: this.state.data.id, subject: this.state.data.subject, message: messageA, ref_number : this.state.data.ref_number }, this.state.ticket_owner_ref_id);
      });
    })//End http service
  }//End handleSubmit


  getData = () => {
    this.setState({ getLoader: true, data: this.props.data });
    HTTP('get', '/ticket/get/conversation/' + this.props.data.id).then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.setState({ conversationData: res.data, currentStatus: res.currentStatus, ticket_owner_ref_id: res.ticket_owner_ref_id });
      // console.log(res.data);
    })//End http service
  }//End function

  render() {
    const st = this.state;
    return (
      <div className="conversation-container">
        <h2>{st.data.subject}</h2>
        {(st.currentStatus === 'closed') &&
          <div className="close-label">This ticket is closed. You may reply to this ticket to reopen it.</div>
        }
        {!st.resetCollapse &&
          <Collapse ghost onClick={() => this.setState({ collapseActiveKey: "1" })}>
            <Panel header={
              <Button className="w-full reply-btn" size="large" type="primary">
                <div className="flex-sb">
                  <div><i className="las la-pen" /> Reply</div>
                  <div><i className="las la-plus"></i></div>
                </div>
              </Button>
            } key="1"
            >
              <div className="form-container">
                <CKEditor
                  editor={ClassicEditor}
                  data={st.message}
                  onBlur={(event, editor) => { const data = editor.getData(); this.setState({ message: data }) }}
                />
                <hr className="hr-1 m-t-15 m-b-15" />
                <div className="text-right">
                  <Button htmlType="submit" size="large" type="primary" onClick={() => this.submitReply()} loading={st.loader}>Submit</Button>
                </div>
              </div>
            </Panel>
          </Collapse>
        }
        <ScreenLoader active={st.getLoader}>
          {st.getLoader && <div className="h-300" style={{ background: '#fff', border: '1px solid #212121' }} />}
          {st.conversationData.map((item, i) => {
            return (
              <div key={i} className={`box ${item.client_ref_id ? 'client' : 'admin'}`}>
                <div className="box-header">
                  <div className="avatar-container">
                    <div><Avatar src={item.profile_img} icon={<UserOutlined />} /></div>
                    <div><div className="name">{item.name} &nbsp;<Badge count={item.badge} style={{ backgroundColor: item.color }} /></div><div className="title">{item.title}</div></div>
                  </div>
                  <div className="fs-12">{item.inserted_date}</div>
                </div>
                <div className="data" dangerouslySetInnerHTML={{ __html: item.message }} />
              </div>
            )
          })}
        </ScreenLoader>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.props.data.id && this.getData();
  }//End componentDidMount
  componentDidUpdate(np) {
    if (np.data !== this.props.data) {
      this.getData();
    }//End if condition
  }
}//End class
export default Conversation