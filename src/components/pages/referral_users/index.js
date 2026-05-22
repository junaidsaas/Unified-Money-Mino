import React, { Component } from 'react'
import PageTitle from '../mutual/pageTitle';
import ScreenLoader from '../../externalComponents/screen-loader'
import { Tabs, Tooltip } from 'antd';
import DataTable from '../../externalComponents/andt-data-table-component';
import { HTTP, StatusSeparateData } from '../../services';

const { TabPane } = Tabs;


class ReferralUsers extends Component {
  state = {
    loader: false,
    data: [],
    tableData: [],
    statusList: []
  }
  render() {
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'Full Name (Username)',
        dataIndex: 'name',
        width: '20%',
        sorter: (a, b) => a.name.localeCompare(b.name),
      }, {
        title: 'Email Address',
        dataIndex: 'email',
        width: '20%',
        sorter: (a, b) => a.email.localeCompare(b.email),
      }, {
        title: 'Contact Number',
        dataIndex: 'contact_number',
        width: '15%',
        sorter: (a, b) => a.contact_number.localeCompare(b.contact_number),
        render: (e) => <div>{e ? e : '-'}</div>
      }, {
        title: 'Current Level',
        dataIndex: 'current_level',
        width: '12%',
        sorter: (a, b) => a.current_level.localeCompare(b.current_level),
      }, {
        title: 'Join Date',
        dataIndex: 'join_date',
        width: '20%',
        sorter: (a, b) => a.join_date.localeCompare(b.join_date),
      }];

    const columnsAll = [
      ...columns,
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
          </span>
      }
    ];

    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-users-cog"
          titleSpan="Referral"
          titleHeading="Users"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Referral Users' }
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
                      columns={d.name === 'all' ? columnsAll : columns}
                      dataSource={st.tableData[d.name]}
                      showSizeChanger={true}
                      pagination={{ itemDetails: true, showOnSinglePage: true }}
                      customFilter="true"
                      customFilterLabel="Filter by"
                      customFilterCol={[
                        { label: 'Full Name (Username)', value: 'name' },
                        { label: 'Email Address', value: 'email' },
                        { label: 'Contact Number', value: 'contact_number' },
                        { label: 'Current Level', value: 'current_level' },
                        { label: 'Join Date', value: 'join_date' }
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
    HTTP('post', '/referralUsers/get').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      let tableData = StatusSeparateData(res.data, res.statusList);
      this.setState({ data: res.data, tableData: tableData, statusList: res.statusList });
    });
  }//End componentDidMount
}//End class
export default ReferralUsers