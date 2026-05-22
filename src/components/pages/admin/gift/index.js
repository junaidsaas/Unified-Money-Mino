import React, { Component } from 'react'
import PageTitle from '../../mutual/pageTitle';
import ExportData from '../../mutual/exportData';
import ScreenLoader from '../../../externalComponents/screen-loader'
import { Tabs, Tooltip, Modal, Menu, Dropdown, Button } from 'antd';
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, StatusSeparateData } from '../../../services';
import ViewDetails from '../users/partial/viewDetails';

const { TabPane } = Tabs;

class GiftSummary extends Component {
  state = {
    loader: false,
    statusLoader: false,
    data: [],
    tableData: [],
    statusList: [],
    viewSenderDetailModal: false,
    viewReceiverDetailModal: false,
    selectedUser: ''
  }

  render() {
    const columnAction = [{
      title: 'Action',
      dataIndex: 'status',
      align: 'center',
      width: '5%',
      render: (e, row) =>
        e === 'approved' ? '-' :
          <Dropdown overlay={
            <Menu>
              <Menu.Item key={1.3}>
                <button className="btn_to_link" onClick={() => this.setState({ viewSenderDetailModal: true, selectedUser: row })}>
                  <i className="las la-table pos-relative top-1 fs-16 p-t-2" /> View Sender Details
                </button>
              </Menu.Item>
              <Menu.Item key={1.4}>
                <button className="btn_to_link" onClick={() => this.setState({ viewReceiverDetailModal: true, selectedUser: row })}>
                  <i className="las la-table pos-relative top-1 fs-16 p-t-2" /> View Receiver Details
                </button>
              </Menu.Item>
            </Menu>
          } placement="bottomRight" trigger={['click']} arrow>
            <Button size="small"><i className="las la-th-list fs-16 p-t-2" /></Button>
          </Dropdown>
    }]
    const columnsJust = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      },
      {
        title: 'Sender Name',
        dataIndex: 'sender_name',
        width: '12%',
        sorter: (a, b) => a.sender_name.localeCompare(b.sender_name),
        // render: (e, row) => <span>{row.sender_name} ({row.sender_username})</span>
      }, {
        title: 'Receiver Name',
        dataIndex: 'receiver_name',
        width: '12%',
        sorter: (a, b) => a.receiver_name.localeCompare(b.receiver_name),
        // render: (e, row) => <span>{row.receiver_name} ({row.receiver_username})</span>
      }, {
        title: 'Board Name',
        dataIndex: 'board_name',
        width: '12%',
        sorter: (a, b) => a.board_name.localeCompare(b.board_name),
        // render: (e, row) => <span>{row.receiver_name} ({row.receiver_username})</span>
      }, {
        title: 'Received on Level',
        dataIndex: 'received_on_level',
        width: '12%',
        sorter: (a, b) => a.received_on_level.localeCompare(b.received_on_level),
      }, {
        title: 'Amount',
        dataIndex: 'amount',
        width: '7%',
        sorter: (a, b) => a.amount.localeCompare(b.amount)
      }, 
      // }, {
      //   title: 'Email Address',
      //   dataIndex: 'email',
      //   width: '14%',
      //   sorter: (a, b) => a.email.localeCompare(b.email),
      // },
      {
        title: 'Received Date',
        dataIndex: 'received_date',
        width: '15%',
        sorter: (a, b) => a.received_date.localeCompare(b.received_date),
      }
    ];
    const columnsAll = [
      ...columnsJust,
      {
        title: 'Status',
        dataIndex: 'status',
        align: 'center',
        width: '6%',
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (record) =>
          <span>
            {record === 'approved' && <Tooltip placement="left" title={'Approved'}><i className="success fs-18 las la-check-circle" /></Tooltip>}
            {record === 'unapproved' && <Tooltip placement="left" title={'Unapproved'}><i className="pending fs-18 las la-exclamation-circle" /></Tooltip>}
          </span>
      },
      ...columnAction
    ];
    const columns = [...columnsJust, ...columnAction];

    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-gift"
          titleSpan="Gift"
          titleHeading="Summary"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Gift Received' }
          ]}
        />
        <div className="container pos-relative">
          <ScreenLoader active={st.loader}>
            {st.loader && <div className="h-300" />}

            <Tabs type="card" defaultActiveKey="1" >
              {st.statusList.map((d, i) => {
                return (
                  <TabPane key={i} tab={<span className="flex-c-m"><i className={`${d.icon} fs-18`} /> &nbsp;{d.value} ({st.tableData[d.name] ? st.tableData[d.name].length : '0'})</span>}>
                    <DataTable
                      columns={d.name === 'all' ? columnsAll : (d.name === 'approved' ? columnsJust : columns)}
                      dataSource={st.tableData[d.name]}
                      showSizeChanger={true}
                      pagination={{ itemDetails: true, showOnSinglePage: true }}
                      customFilter="true"
                      customFilterLabel="Filter by"
                      customFilterCol={[
                        { label: 'Sender Name', value: 'sender_name' },
                        { label: 'Sender Name', value: 'receiver_name' },
                        { label: 'Board Name', value: 'board_name' },
                        { label: 'Received on Level', value: 'received_on_level' },
                        { label: 'Amount', value: 'amount' },
                        { label: 'Received Date', value: 'received_date' }
                      ]}
                    />
                  </TabPane>
                )
              })}
            </Tabs>
            <div className="tab-right-bar">
              <div className="border-box"><ExportData dataType="gift" /></div>
            </div>
          </ScreenLoader>
        </div>
        <Modal
          width={960}
          maskClosable={false}
          centered={true}
          title={'View Sender Detail'}
          visible={st.viewSenderDetailModal}
          onOk={() => this.setState({ viewSenderDetailModal: false })}
          onCancel={() => this.setState({ viewSenderDetailModal: false })}
          footer={null}
        >
          <ViewDetails id={st.selectedUser.sender_id} />
        </Modal>
        <Modal
          width={960}
          maskClosable={false}
          centered={true}
          title={'View Receiver Detail'}
          visible={st.viewReceiverDetailModal}
          onOk={() => this.setState({ viewReceiverDetailModal: false })}
          onCancel={() => this.setState({ viewReceiverDetailModal: false })}
          footer={null}
        >
          <ViewDetails id={st.selectedUser.receiver_id} />
        </Modal>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('get', '/adminGift/get/').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      let tableData = StatusSeparateData(res.data, res.statusList);
      this.setState({ data: res.data, tableData: tableData, statusList: res.statusList });
    });
  }//End componentDidMount
}//End class
export default GiftSummary;