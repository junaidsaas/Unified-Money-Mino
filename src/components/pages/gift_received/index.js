import React, { Component } from 'react'
import PageTitle from '../mutual/pageTitle';
import ScreenLoader from '../../externalComponents/screen-loader'
import { Tabs, Tooltip, Button, Popconfirm, Spin } from 'antd';
import DataTable from '../../externalComponents/andt-data-table-component';
import { HTTP, StatusSeparateData, UpdateRowInList, ListKeyReset, SetUserData, GetUserData } from '../../services';

const { TabPane } = Tabs;


class GiftReceived extends Component {
  state = {
    loader: false,
    statusLoader: {},
    data: [],
    tableData: [],
    statusList: [],
    userData: GetUserData()
  }
  changeStatus = (row) => {
    let statusLoaderObj = {};
    statusLoaderObj[row.id] = true;
    this.setState({ statusLoader: statusLoaderObj });
    HTTP('get', '/gift/post/giftApprove/' + row.id).then(res => {
      statusLoaderObj[row.id] = false;
      this.setState({ statusLoader: statusLoaderObj });
      if (!res) { return false; }

      row.status = res.statusName;
      let data = UpdateRowInList(row, this.state.data);
      data = ListKeyReset(data);
      // console.log(data);
      let tableData = StatusSeparateData(data, this.state.statusList);
      this.setState({ data: data, tableData: tableData });
      this.setState({ userData: { ...this.state.userData, amounts: res.data } }, () => {
        SetUserData(this.state.userData);
      });
    });
  }//End function
  render() {
    const columnAction = [{
      title: 'Action',
      dataIndex: 'status',
      align: 'center',
      width: '5%',
      render: (e, d) =>
        e === 'approved' ? '-' :
          <Spin size="small" spinning={st.statusLoader[d.id] ? true : false}>
            <Popconfirm
              title="Are you sure?"
              onConfirm={() => this.changeStatus(d)}
              okText="Yes"
              cancelText="No"
              placement="topRight"
            >
              <Button size="small" type="primary">Approve</Button>
            </Popconfirm>
          </Spin>
    }]
    const columnsJust = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      },{
        title: 'Sender Name (Username)',
        dataIndex: 'name',
        width: '20%',
        sorter: (a, b) => a.name.localeCompare(b.name),
      }, {
        title: 'Sender Contact Number',
        dataIndex: 'contact_number',
        width: '18%',
        sorter: (a, b) => a.contact_number.localeCompare(b.contact_number),
        render: (e) => <div>{e ? e : '-'}</div>
      }, {
        title: 'Received on Level',
        dataIndex: 'received_on_level',
        width: '16%',
        sorter: (a, b) => a.received_on_level.localeCompare(b.received_on_level),
      }, {
        title: 'Amount',
        dataIndex: 'amount',
        width: '10%',
        sorter: (a, b) => a.amount.localeCompare(b.amount),
        // }, {
        //   title: 'Email Address',
        //   dataIndex: 'email',
        //   width: '14%',
        //   sorter: (a, b) => a.email.localeCompare(b.email),
      }, {
        title: 'Received Date',
        dataIndex: 'received_date',
        width: '18%',
        sorter: (a, b) => a.received_date.localeCompare(b.received_date),
      }
    ];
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
          titleIcon="las la-dolly-flatbed"
          titleSpan="Gift"
          titleHeading="Received"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Gift Received' }
          ]}
        />
        <div className="container">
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
                        { label: 'Sender Username', value: 'username' },
                        { label: 'Sender Name', value: 'name' },
                        { label: 'Sender Contact Number', value: 'contact_number' },
                        { label: 'Amount', value: 'amount' },
                        { label: 'Received Date', value: 'received_date' }
                      ]}
                    />
                  </TabPane>
                )
              })}
            </Tabs>

          </ScreenLoader>
        </div>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('get', '/gift/get/giftReceived').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      let tableData = StatusSeparateData(res.data, res.statusList);
      this.setState({ data: res.data, tableData: tableData, statusList: res.statusList });
    });
  }//End componentDidMount
}//End class
export default GiftReceived;