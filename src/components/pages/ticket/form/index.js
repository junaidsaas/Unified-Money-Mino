import React, { Component } from 'react'
import PageTitle from '../../mutual/pageTitle';
import { Row, Col, Form, Button, message } from 'antd';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { AntInput } from '../../../externalComponents/antd-fields';
import { HTTP } from '../../../services';
import RecentTickets from '../../mutual/ticket/recentTickets';
import { AddTicketNotifyToAdmin } from '../../../services/fireStoreServices';
// import '../styles.less';

class TicketForm extends Component {
  state = {
    loader: false,
    message: '',
    resetRecentTicket: false,
  }

  formRef = React.createRef();

  handleSubmit = (values) => {
    values.message = this.state.message;
    if (!values.message) { message.error("Please type some message"); return false; }
    this.setState({ loader: true });
    HTTP('post', '/ticket/post/', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ message: '', resetRecentTicket: true }, () => {
        this.setState({ resetRecentTicket: false });
        AddTicketNotifyToAdmin({ id: res.id, subject: values.subject, message: values.message, ref_number : res.ref_number });
      });
      this.formRef.current.resetFields();
    })//End http service
  }//End handleSubmit


  render() {
    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-comment-dots"
          titleSpan="Open"
          titleHeading="Ticket"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Overview' }
          ]}
        />
        <div className="ticket-container">

          <Row gutter={25}>
            <Col lg={12} md={12} sm={24} xs={24}>
              <div className="container">
                <Form layout="vertical" className="form-style" ref={this.formRef} onFinish={this.handleSubmit} autoComplete="off">
                  <AntInput label="Subject" name="subject" placeholder="Please type subject" />
                  <span className="star">*</span> Message
                  <CKEditor
                    editor={ClassicEditor}
                    data={st.message}
                    // config={{ toolbar: ['bold', 'italic'] }}
                    // onReady={editor => {console.log('Editor is ready to use!', editor);}}
                    //onChange={(event, editor) => {const data = editor.getData();console.log({ event, editor, data });}}
                    onBlur={(event, editor) => { const data = editor.getData(); this.setState({ message: data }) }}
                  // onFocus={(event, editor) => {console.log('Focus.', editor);}}
                  />
                  <hr className="hr-1 m-t-15 m-b-15" />
                  <div className="text-right">
                    <Button htmlType="submit" size="large" type="primary" loading={st.loader}>Submit</Button>
                  </div>
                </Form>
              </div>
            </Col>
            <Col lg={12} md={12} sm={24} xs={24}>
              {!st.resetRecentTicket && <RecentTickets />}
            </Col>
          </Row>

        </div>
      </div>
    )//End return
  }//End render
}//End class
export default TicketForm