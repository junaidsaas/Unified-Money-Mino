<?php
#Header ---------------------------------//
$header = "
    <table border='0' width='100%' style='font-size:12px'>
    <tr>
        <td width='40%'>" . $companyDetails['name'] . "</td>
        <td width='60%' style='text-align:right'> " . $reportName . "</td>
    </tr>
    </table>
    <hr style='margin:5px 0px;border: 0.5pt solid #ccc'/>
    ";

$footer = "
    <hr style='margin:5px 0px;border: 0.5pt solid #ccc'/>
    <table border='0' width='100%' style='font-size:12'>
    <tr>
        <td width='40%'>" . date('M jS Y',strtotime($server_date)).', '.$server_time. "</td>
        <td width='60%' style='text-align:right'>Page {PAGENO} of {nbpg}</td>
    </tr>
    </table>
    ";

$htmlHeader = '
    <html xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head>
      <title>Reporting</title>
      <!--[if gte mso 9]>
      <xml>
          <x:ExcelWorkbook>
              <x:ExcelWorksheets>
                  <x:ExcelWorksheet>
                      <x:Name>Student Data</x:Name>
                      <x:WorksheetOptions>
                          <x:Print>
                              <x:ValidPrinterInfo/>
                          </x:Print>
                      </x:WorksheetOptions>
                  </x:ExcelWorksheet>
              </x:ExcelWorksheets>
          </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        .list_table{
          font-size: 12px;
          border-left:1px solid #d8d8d8;
        }
        .list_table th{
          padding:6px 10px;
          border-top:1px solid #d8d8d8;
          text-align:left;
          border-bottom: 1px solid #e2e2e2;
          border-right:1px solid #d8d8d8
        }
        .list_table td{
          padding:4px 10px;
          border-bottom: 1px solid #e2e2e2;
          border-right:1px solid #d8d8d8
        }
        .list_table tr:nth-child(even) {background: #f5f5f5}
        .list_table tr:nth-child(odd) {background: #FFF}
      </style>
    </head>
    <body style="font-family: \'Roboto\', sans-serif;">
  ';
$htmlFooter = '</table></body></html>';
