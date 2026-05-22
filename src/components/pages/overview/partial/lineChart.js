import React, { Component } from 'react'
import { Line } from '@ant-design/charts';
import { HTTP } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader'


class LineChart extends Component {
  state = {
    loader: false,
    data: [],
    height: 368
  }
  render() {
    const st = this.state;
    const config = {
      data: st.data,
      xField: 'year',
      yField: 'value',
      seriesField: 'category',
      legend: false,
      height: st.height,
      yAxis: {
        label: {
          // formatter: function formatter(v) {
          //   return ''.concat(v).replace(/\d{1,3}(?=(\d{3})+$)/g, function (s) {
          //     return ''.concat(s, ',');
          //   });
          // },
        },
      },
      color: ['#1979C9', '#D62A0D', '#FAA219'],
    };
    return (
      <ScreenLoader active={st.loader}>
        <h2>STATISTIC</h2>
        {
          st.data.length > 0 ? <Line {...config} /> :
            <div style={{ height: st.height, border: '1px dashed #999', background: '#fbfbfb', borderRadius: '10px' }} className="flex-c-m">
              <h2>No Data Found yet!</h2>
            </div>
        }
      </ScreenLoader>
    )//return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('get', '/overview/get/lineChart').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default LineChart;