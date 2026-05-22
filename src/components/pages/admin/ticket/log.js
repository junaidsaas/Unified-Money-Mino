import React, { Component } from 'react'
import PageTitle from '../../mutual/pageTitle';
import { Tabs, Button, Popconfirm, Spin } from 'antd';
import ScreenLoader from '../../../externalComponents/screen-loader'
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, SaveArrLocalStorage, StatusSeparateData, UpdateRowInList, ListKeyReset } from '../../../services';
import './styles.less';

const { TabPane } = Tabs;

class TicketLog extends Component {
  state = {
    loader: false,
    data: [],
    tableData: [],
    statusList: [],
    statusLoader: {}
  }

  changeStatus = (row, status) => {

    if (status === 'closed') {
      row.status = 'Closed';
      row.statusName = 'Closed';
    }
    if (status === 'open') {
      row.status = 'Question';
      row.statusName = 'Opened';
    }

    let statusLoaderObj = {};
    statusLoaderObj[row.id] = true;
    this.setState({ statusLoader: statusLoaderObj });
    HTTP('get', '/adminTicket/post/changeStatus/id/' + row.id + '/status/' + status + '/statusName/' + row.statusName).then(res => {
      statusLoaderObj[row.id] = false;
      this.setState({ statusLoader: statusLoaderObj });
      if (!res) { return false; }

      row.btnClass = status;

      let data = UpdateRowInList(row, this.state.data);
      data = ListKeyReset(data);
      // console.log(data);
      let tableData = StatusSeparateData(data, this.state.statusList);
      this.setState({ data: data, tableData: tableData });
      // this.setState({ userData: { ...this.state.userData, amounts: res.data } }, () => {
      //   SetUserData(this.state.userData);
      // });
    });
  }//End changeStatus

  render() {
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'Ticket Number',
        dataIndex: 'ref_number',
        width: '15%',
        sorter: (a, b) => a.ref_number.localeCompare(b.ref_number),
      }, {
        title: 'Subject',
        dataIndex: 'subject',
        width: '35%',
        sorter: (a, b) => a.subject.localeCompare(b.subject)
      }, {
        title: 'Status',
        dataIndex: 'status',
        width: '15%',
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (a, b) => <Button onClick={() => SaveArrLocalStorage(b, 'adminTicket')} className={`w-full ${b.btnClass}`}>{a}</Button>
      }, {
        title: 'Last Updated',
        dataIndex: 'last_updated',
        width: '20%',
        sorter: (a, b) => a.last_updated.localeCompare(b.last_updated),
      }, {
        title: 'Action',
        dataIndex: 'status',
        align: 'center',
        width: '10%',
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (record, row) =>
          <Spin size="small" spinning={st.statusLoader[row.id] ? true : false}>
            {record !== 'Closed' ?
              <Popconfirm placement="left" title="Are you sure to close this ticket?" onConfirm={() => this.changeStatus(row, 'closed')} okText="Yes" cancelText="No">
                <Button className="w-full" type="primary">Close</Button>
              </Popconfirm>
              :
              <Popconfirm placement="left" title="Do you want to open this again?" onConfirm={() => this.changeStatus(row, 'open')} okText="Yes" cancelText="No">
                <Button className="w-full" type="primary">Open</Button>
              </Popconfirm>
            }
          </Spin>
      }];






    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-ticket-alt"
          titleSpan="User's"
          titleHeading="Ticket"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'User\'s Ticket' }
          ]}
        />
        <div className="container ticket-log">
          <ScreenLoader active={st.loader}>
            {st.loader && <div className="h-300" />}
            <Tabs type="card" defaultActiveKey="1" >
              {st.statusList.map((d, i) => {
                return (
                  <TabPane key={i} tab={<span className="flex-c-m"><i className={`${d.icon} fs-18`} /> &nbsp;{d.value} ({st.tableData[d.name] ? st.tableData[d.name].length : '0'})</span>}>
                    <DataTable
                      columns={columns}
                      dataSource={st.tableData[d.name]}
                      showSizeChanger={true}
                      pagination={{ itemDetails: true, showOnSinglePage: true }}
                      customFilter="true"
                      customFilterLabel="Filter by"
                      customFilterCol={[
                        { label: 'Ticket Number', value: 'ref_number' },
                        { label: 'Subject', value: 'subject' },
                        { label: 'Status', value: 'status' },
                        { label: 'Last Updated', value: 'last_updated' }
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
    HTTP('post', '/adminTicket/get/').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      let tableData = StatusSeparateData(res.data, res.statusList);
      this.setState({ data: res.data, tableData: tableData, statusList: res.statusList });
    });
  }//End componentDidMount
}//End class
export default TicketLog