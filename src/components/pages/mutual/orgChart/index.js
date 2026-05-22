import React, { Component } from 'react';
// import data from "./data.json";
import { Avatar, Tree, Tabs, Row, Col, Badge, Menu, Tooltip } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { HTTP, CapitalizeEachWord, GetUserData } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';
import $ from 'jquery';
import './styles.less';

const { TabPane } = Tabs;

const Card = (props) => {
  // console.log(props);
  const hideDataOnSplitUserSide = ((props.idBackArr.length > 0) && props.notAdmin);
  return (
    <ul>
      {props.data.map((item, i) => (
        <li className="card" key={item.id}>
          <div className="card-inner">
            {(i === 0 && props.idBackLength > 0) ? <button className="btn_to_link back_btn" onClick={() => props.getBack()}><i className="las la-angle-double-left" /> Back</button> : ''}
            <Tooltip placement="bottom" title={CapitalizeEachWord(item.status.replace('_', ' '))}>
              <button type="button" className={`btn_to_link btn_box ${item.status}`} onClick={
                (item.main || item.status === 'vacant' || (item.children && item.children[0].status === 'vacant') || !item.children) ?
                  undefined :
                  () => props.getData(item.id, item.link)}>
                <Avatar src={(!hideDataOnSplitUserSide && item.profileImage) ? item.profileImage : ''} icon={<UserOutlined />} />
                <span className="heading">{(!hideDataOnSplitUserSide && item.name) ? item.name : '-'}</span>
                <span className="sub-heading">{(!hideDataOnSplitUserSide && item.username) ? `(${item.username})` : '-'}</span>
              </button>
            </Tooltip>
          </div>
          {item.children?.length && <Card data={item.children} notAdmin={props.notAdmin} getData={(a, b) => props.getData(a, b)} idBackArr={props.idBackArr} getBack={() => props.getBack()} />}
        </li>
      ))}
    </ul>
  );
};
class EmployeeChart extends Component {
  state = {
    loader: false,
    data: [],
    treeData: [],
    idBack: [],
    selectedUserId: '',
    selectedLevel: '1',
    totalLevelArr: [],
    currentLevel: '',
    gud: GetUserData()
  }
  getData = (id = this.state.selectedUserId, allow = true, back = false) => {
    if (!allow) { return false; }
    // console.log('/board/get/orgChart/level/' + this.state.selectedLevel + '/user_id/' + id);
    this.setState({ loader: true });
    HTTP('get', '/board/get/orgChart/level/' + this.state.selectedLevel + '/user_id/' + id).then(res => {
      this.setState({ loader: false });
      // console.log(res);
      if (!res) { return false; }
      this.setState({ data: res.data, treeData: res.treeData, totalLevelArr: res.totalLevelArr, currentLevel : res.currentLevel });
      this.state.selectedLevel === '1' && this.removeActiveFilter(true);

      if (id && !back) {
        let arr = this.state.idBack;
        arr.push(id);
        arr = arr.filter((x, i, a) => a.indexOf(x) === i); //Make array unique
        this.setState({ idBack: arr });
      }//End if condition
      if (id && back) {
        var idBack = this.state.idBack;
        idBack.pop();
        this.setState({ idBack: idBack })
      }//End if condition

    })//End http service
  }//End function

  getBack = () => {
    var backId = this.state.idBack;
    var id = '';
    if (backId.length === 1) {
      this.setState({ idBack: [] });
    } else {
      id = backId[backId.length - 2];
    }//End if condition
    this.setState({ selectedLevel: '1', selectedUserId: id }, () => {
      this.removeActiveFilter(true);
      this.getData(id, true, true);
    });
  }//End function

  removeActiveFilter = (setFirst = false) => {
    $('#level-filter ul li').removeClass('ant-menu-item-selected');
    setFirst && $('#level-filter ul li:first-child').addClass('ant-menu-item-selected');
  }//End function

  render() {
    const st = this.state;
    // console.log(st.gud.general_user_ref_id)
    const cardRender =
      <div className="of-auto">
        <div className="org-tree">
          <Card data={st.data} notAdmin={st.gud.general_user_ref_id} getData={(a, b) => this.setState({ selectedLevel: '1', selectedUserId: a }, () => { this.getData(a, b) })} idBackLength={st.idBack.length} idBackArr={st.idBack} getBack={() => this.getBack()} />
        </div>
      </div>;
    return (
      <Row gutter={15}>
        <Col lg={5} md={7} sm={24} xs={24} className="view-padding-bottom-767">
          <div className="container org-tree-container p-0-imp">
            <h3 className="p-t-15 p-l-15 p-r-15">Filter by Level</h3>
            <hr className="hr-1 m-b-15" />
            <div id="level-filter" className="of-hidden p-b-20" onClick={() => this.removeActiveFilter()}>
              <Menu>
                {st.totalLevelArr.map((item, i) => {
                  return (
                    <Menu.Item type="button" disabled={((i + 1) > st.currentLevel)} className={`btn_to_link btn_level ${item.done ? 'level_complete' : ''}`} key={item.level} onClick={() =>
                      (item !== this.state.selectedLevel) && this.setState({ selectedLevel: item.level }, () => {
                        this.getData();
                      })}>
                      <div className="flex-sb-m w-full">
                        <span className="lh-1-6">
                          <b>Level {item.level} {(item.done) ? <span className="fs-11">(Completed)</span> : ''}</b><br /><span className="fs-12">Amount ${item.dollar}, Regift ${item.reGift}</span>
                        </span>
                        {/* <span><Badge count={item.level} /></span> */}
                      </div>
                    </Menu.Item>
                  )
                })}
              </Menu>
            </div>
          </div>
        </Col>
        <Col lg={19} md={17} sm={24} xs={24}>
          <div className="container org-tree-container">
            <div className="status-bar">
              <span>Active &nbsp;<Badge color="green" /></span><span>In Active &nbsp;<Badge color="orange" /></span><span>Vacant &nbsp;<Badge color="blue" /></span>
            </div>
            <ScreenLoader active={st.loader}>
              {(st.loader && st.data.length === 0) && <div className="h-435" />}
              {/* {st.loader ? <div className="h-435" /> : */}
              <React.Fragment>
                {st.gud.general_user_ref_id ?
                  cardRender
                  :
                  <Tabs type="card" defaultActiveKey="1" >
                    <TabPane key={1} tab={<span><i className="las la-sitemap" /> Tree Chart</span>}>
                      {cardRender}
                    </TabPane>
                    <TabPane key={2} tab={<span><i className="las la-list-ul" /> Tree List</span>}>
                      <Tree showLine treeData={st.treeData} />
                    </TabPane>
                  </Tabs>
                }
              </React.Fragment>
              {/* } */}
            </ScreenLoader>
          </div>
        </Col>
      </Row>
    )//End return
  }//End render
  componentDidMount() { this.getData(); }//End componentDidMount
}//End class
export default EmployeeChart;