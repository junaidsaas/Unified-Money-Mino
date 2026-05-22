import React, { Component } from 'react'
import PageTitle from '../../mutual/pageTitle';
import ExportData from '../../mutual/exportData';
import ScreenLoader from '../../../externalComponents/screen-loader'
import { Tabs, Tooltip, Spin, Modal, Menu, Dropdown, Button } from 'antd';
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, StatusSeparateData, UpdateRowInList, ListKeyReset } from '../../../services';
import ViewDetails from './partial/viewDetails';
import UserEditForm from './partial/userEditForm';

const { TabPane } = Tabs;
const { SubMenu } = Menu;
const { confirm } = Modal;

class AllUsers extends Component {
  state = {
    loader: false,
    statusLoader: {},
    data: [],
    tableData: [],
    statusList: [],
    viewUserDetailModal: false,
    viewUserEditModal: false,
    selectedUser: ''
  }

  changeStatusConfirmModal = (row, newStatusData) => {
    let th = this;
    confirm({
      title: 'Are you sure to change status for this user?',
      content: <div>When clicked the Yes button, user status will be changed as <strong>{newStatusData.value}</strong></div>,
      okText: "Yes",
      cancelText: "No",
      onOk() { th.changeStatus(row, newStatusData) },
      onCancel() { },
    });
  }//End if condition

  changeStatus = (row, newStatusData) => {
    let statusLoaderObj = {};
    statusLoaderObj[row.id] = true;
    this.setState({ statusLoader: statusLoaderObj });
    HTTP('get', '/adminAllUsers/post/changeStatus/id/' + row.id + '/status/' + newStatusData.name + '/statusName/' + newStatusData.value).then(res => {
      statusLoaderObj[row.id] = false;
      this.setState({ statusLoader: statusLoaderObj });
      if (!res) { return false; }

      row.status = newStatusData.name;
      let data = UpdateRowInList(row, this.state.data);
      data = ListKeyReset(data);
      // console.log(data);
      let tableData = StatusSeparateData(data, this.state.statusList);
      this.setState({ data: data, tableData: tableData });
      // this.setState({ userData: { ...this.state.userData, amounts: res.data } }, () => {
      //   SetUserData(this.state.userData);
      // });
    });
  }//End function


  getUserData = (board) => {
    this.setState({ loader: true });
    HTTP('post', '/adminAllUsers/get/index/board/' + (board ? board : '')).then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      let tableData = StatusSeparateData(res.data, res.statusList);
      this.setState({ data: res.data, tableData: tableData, statusList: res.statusList });
    });
  }//End function


  render() {
    const columnAction = [{
      title: 'Action',
      dataIndex: 'status',
      align: 'center',
      width: '5%',
      render: (e, row) =>
        e === 'approved' ? '-' :
          <Spin size="small" spinning={st.statusLoader[row.id] ? true : false}>
            <Dropdown overlay={
              <Menu>
                <SubMenu title="Change Status as" key={'sub'}>
                  {this.state.statusList.map((item, i) => {
                    return ((item.name !== e && item.name !== 'all') && <Menu.Item key={i}><button className="p-r-20-imp btn_to_link" onClick={() => this.changeStatusConfirmModal(row, item)}>{item.value}</button></Menu.Item>)
                  })}
                </SubMenu>
                <Menu.Divider />
                <Menu.Item key={1.3}>
                  <button className="btn_to_link" onClick={() => this.setState({ viewUserDetailModal: true, selectedUser: row })}>
                    <i className="las la-table pos-relative top-1 fs-16 p-t-2" /> View User Details
                  </button>
                </Menu.Item>
                <Menu.Item key={1.4}>
                  <button className="btn_to_link" onClick={() => this.setState({ viewUserEditModal: true, selectedUser: row })}>
                    <i className="las la-edit pos-relative top-1 fs-16 p-t-2" /> Edit User
                  </button>
                </Menu.Item>
              </Menu>
            } placement="bottomRight" trigger={['click']} arrow>
              <Button size="small"><i className="las la-th-list fs-16 p-t-2" /></Button>
            </Dropdown>
            {/* <button size="small" type="primary">Approve</button> */}
          </Spin>
    }]
    const columnsJust = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'Full Name (username)',
        dataIndex: 'name',
        width: '18%',
        sorter: (a, b) => a.name.localeCompare(b.name),
      }, {
        title: 'Current Level',
        dataIndex: 'current_level',
        width: '11%',
        sorter: (a, b) => a.current_level.localeCompare(b.current_level),
      }, {
        title: 'Email Address',
        dataIndex: 'email',
        width: '19%',
        sorter: (a, b) => a.email.localeCompare(b.email),
      }, {
        title: 'Contact Number',
        dataIndex: 'contact_number',
        width: '13%',
        sorter: (a, b) => a.contact_number.localeCompare(b.contact_number),
        render: (e) => <div>{e ? e : '-'}</div>
      }, {
        title: 'Reg. By',
        dataIndex: 'registered_by',
        width: '8%',
        sorter: (a, b) => a.registered_by.localeCompare(b.registered_by),
      }, {
        title: 'Join Date',
        dataIndex: 'join_date',
        width: '18%',
        sorter: (a, b) => a.join_date.localeCompare(b.join_date),
      }];

    const columnsAll = [
      ...columnsJust,
      {
        title: 'Status',
        dataIndex: 'status',
        align: 'center',
        width: '8%',
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (record) =>
          <span>
            {record === 'active' && <Tooltip placement="left" title={'Active'}><i className="success fs-18 las la-check-circle" /></Tooltip>}
            {record === 'in_active' && <Tooltip placement="left" title={'In Active'}><i className="pending fs-18 las la-exclamation-circle" /></Tooltip>}
            {record === 'delete' && <Tooltip placement="left" title={'Deleted'}><i className="delete fs-18 las la-times-circle" /></Tooltip>}
          </span>
      },
      ...columnAction
    ];
    const columns = [...columnsJust, ...columnAction];

    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-users"
          titleSpan={this.props.match.params.boardUrlName ? this.props.match.params.boardUrlName.replaceAll('_',' ') : 'All'}
          titleHeading="Users"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Referral Users' }
          ]}
        />
        <div className="container pos-relative">
          <ScreenLoader active={st.loader}>
            {(st.loader && st.data.length === 0) && <div className="h-300" />}
            <Tabs type="card" defaultActiveKey="1" >
              {st.statusList.map((d, i) => {
                return (
                  <TabPane key={i} tab={<span className="flex-c-m"><i className={`${d.icon} fs-18`} /> &nbsp;{d.value} ({st.tableData[d.name] ? st.tableData[d.name].length : '0'})</span>}>
                    <DataTable
                      columns={d.name === 'all' ? columnsAll : columns}
                      dataSource={st.tableData[d.name]}
                      showSizeChanger={true}
                      pagination={{ itemDetails: true, showOnSinglePage: true }}
                      customFilter="true"
                      customFilterLabel="Filter by"
                      customFilterCol={[
                        { label: 'Full Name (username)', value: 'name' },
                        { label: 'Current Level', value: 'current_level' },
                        { label: 'Email Address', value: 'email' },
                        { label: 'Contact Number', value: 'contact_number' },
                        { label: 'Reg. By', value: 'registered_by' },
                        { label: 'Join Date', value: 'join_date' }
                      ]}
                    />
                  </TabPane>
                )
              })}
            </Tabs>
            <div className="tab-right-bar">
              <div className="border-box"><ExportData dataType="users" /></div>
            </div>
          </ScreenLoader>
        </div>

        <Modal
          width={960}
          maskClosable={false}
          centered={true}
          title={'View User Detail'}
          visible={st.viewUserDetailModal}
          onOk={() => this.setState({ viewUserDetailModal: false })}
          onCancel={() => this.setState({ viewUserDetailModal: false })}
          footer={null}
        >
          <ViewDetails id={st.selectedUser.id} />
        </Modal>

        <Modal
          width={960}
          maskClosable={false}
          centered={true}
          title={'User Edit Form'}
          visible={st.viewUserEditModal}
          onOk={() => this.setState({ viewUserEditModal: false })}
          onCancel={() => this.setState({ viewUserEditModal: false })}
          footer={null}
        >
          <UserEditForm id={st.selectedUser.id} closeModal={(updatedData) => {
            this.setState({ viewUserEditModal: false });
            let data = UpdateRowInList({ ...st.selectedUser, ...updatedData }, this.state.data);
            data = ListKeyReset(data);
            let tableData = StatusSeparateData(data, this.state.statusList);
            this.setState({ data: data, tableData: tableData });
          }} />
        </Modal>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.getUserData(this.props.match.params.boardUrlName);
  }//End componentDidMount
  componentDidUpdate(preProps) {
    if (preProps.match.params.boardUrlName !== this.props.match.params.boardUrlName) {
      this.getUserData(this.props.match.params.boardUrlName);
    }
  }
}//End class
export default AllUsers