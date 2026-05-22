import React, { Component } from 'react'
import { Pie } from '@ant-design/charts';
import { HTTP } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader'
// import { arraySumByProperty } from '../../../services';
import $ from 'jquery';


class PieChart extends Component {
	state = {
		loader: false,
		data: {}
	}
	render() {
		const dt = this.state.data;
		var config = {
			appendPadding: 0,
			data: [
				{
					type: 'Complete',
					value: dt.completed_per-1,
				},
				{
					type: 'Remaining',
					value: dt.remaining_per,
				},
			],
			angleField: 'value',
			// color: '#fafafa',
			color: ['#61ca6b', '#ec904a'],
			colorField: 'type',
			radius: 0.8,
			innerRadius: 0.8,
			legend: false,
			label: {
				type: 'inner',
				offset: '-50%',
				content: '',
				style: {
					textAlign: 'center',
					fontSize: 14,
					// border:'1px solid red'
				},
			},
			interactions: [{ type: 'element-active' }],
			// state: {
			// 	active: {
			// 		animate: { duration: 1000, easing: 'easeLinear' },
			// 		style: {
			// 			lineWidth: 2,
			// 			stroke: '#000',
			// 		},
			// 	},
			// },
			statistic: {
				title: false,




				content: {
					style: {
						// lineWidth:20,
						whiteSpace: 'pre-wrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
					},
					// formatter: function formatter() {
					//   return 'AntV\nG2Plot';
					// },
					values: 'dsaf'
				},
			},
		};
		$('.g2-html-annotation').html(dt.completed_per + `%<div class="next_label_heading">${dt.next_level ? 'For Next level '+ dt.next_level : 'Completed'} </div>`);
		return (
			<ScreenLoader active={this.state.loader}>
				<h2 className="current_label_heading">Current level {dt.current_level}</h2>
				<p className="text-center m-0">{dt.completed_per}% {dt.next_level ? 'completed for next level' : 'All levels are completed'}</p>
				<Pie {...config} className="pie_chart" />


				<div className="flex-c pie-footer">
					<div className="flex-m p-r-20 pie_footer_label_first">
						<div className="text-right p-r-15 pie_footer_label">
							Remaining<br />Percentage
						</div>
						<div style={{ color: config.color[1] }} className="pie_footer_percent">{dt.remaining_per}</div>
					</div>
					<div className="flex-m p-l-20">
						<div style={{ color: config.color[0] }} className="pie_footer_percent">{dt.completed_per}</div>
						<div className="p-l-15 pie_footer_label">
							Completed<br />Percentage
						</div>
					</div>
				</div>
			</ScreenLoader>
		)//End return
	}//End render
	componentDidMount() {
		this.setState({ loader: true });
		HTTP('get', '/overview/get/pieChart').then(res => {
			// console.log(res);
			this.setState({ loader: false });
			if (!res) { return false; }
			this.setState({ data: res.data });
			this.props.refData(res.data.totalDirectRef,res.data.totalInDirectRef,res.data.board_name);
		});
	}//End componentDidMount
}//End class
export default PieChart;
