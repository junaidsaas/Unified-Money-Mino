<?php

  $exportIn = $_GET['exportIn'];
  $dataType = $_GET['dataType'];

  if($dataType === 'users'){
    $reportName = 'Users Report';
    include './exportData/includes/headerFooterBodyHead.php';
    include './exportData/includes/users/usersDataArr.php';
    include './exportData/includes/users/usersDataHtml.php';
    // print_rp($arr);
    // echo $html;
  }//End if condition

  if($dataType === 'gift'){
    $reportName = 'Gift Summary Report';
    include './exportData/includes/headerFooterBodyHead.php';
    include './exportData/includes/gift/giftSummaryDataArr.php';
    include './exportData/includes/gift/giftSummaryDataHtml.php';
    // print_rp($arr);
    // echo $html;
  }//End if condition
  //die();

$filePath = '../reports/';
$fileName = $dataType.'_report_'.$session_user_id;
if ($exportIn === 'excel') {
    $res = saveFile($fileName.'.xls', $html,$filePath);
}else if($exportIn === 'csv'){
    $res = htmlTableToCSV($html,$fileName,$filePath);
} else {
    ini_set("pcre.backtrack_limit", "50000000");
    require_once '../plugins/mpdf-8.0.5.0/vendor/autoload.php';
    $res = createPDF(
        $filePath,
        $fileName, //File Name
        $html,
        $header,
        $footer,
        'L'
    );
} //End if condition
$res['path'] = $domainPath . "/reports/" . $res['fileName'].'?us='.rand();
echo json_encode($res);








?>