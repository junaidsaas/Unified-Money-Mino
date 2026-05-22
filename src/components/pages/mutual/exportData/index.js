import React, { Component } from 'react'
import { HTTP, FileDownload } from '../../../services';
import { Button } from 'antd';
import { FilePdfOutlined, FileExcelOutlined } from '@ant-design/icons';


const ButtonGroup = Button.Group;

class ExportData extends Component {
  state = {
    loaderExcel: false,
    loaderCSV: false,
    loaderPdf: false,
  }

  exportReports = (exportIn) => {
    if (exportIn === 'excel') { this.setState({ loaderExcel: true }); }//End i condition
    if (exportIn === 'csv') { this.setState({ loaderCSV: true }); }//End i condition
    if (exportIn === 'pdf') { this.setState({ loaderPdf: true }); }//End i condition

    HTTP('post', '/exportData/get/index/exportIn/' + exportIn + '/dataType/' + this.props.dataType).then(res => {
      this.setState({ loaderCSV: false, loaderExcel: false, loaderPdf: false });
      if (!res) { return false; }
      //console.log(res.data);
      FileDownload(res.path, res.fileName);
    });
  }//End function


  render() {
    const st = this.state;
    return (
      <div className="exportBtnGroup">
        Export: &nbsp;
        <ButtonGroup>
          <Button disabled={st.loaderExcel || st.loaderCSV} loading={st.loaderPdf} icon={<FilePdfOutlined />} onClick={() => this.exportReports('pdf')}>PDF</Button>
          <Button disabled={st.loaderPdf || st.loaderCSV} loading={st.loaderExcel} icon={<FileExcelOutlined />} onClick={() => this.exportReports('excel')}>XLS</Button>
          <Button disabled={st.loaderPdf || st.loaderExcel} loading={st.loaderCSV} icon={<FileExcelOutlined />} onClick={() => this.exportReports('csv')}>CSV</Button>
        </ButtonGroup>
      </div>
    )//End return
  }//End render
}//End class
export default ExportData;