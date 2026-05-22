<?php



  $userId = $_GET['userId'];
  $generalUserId = $_GET['generalUserId'];
  $regDateTime = $_GET['regDateTime'];
  $cronJobDateTime = $_GET['cronJobDateTime'];
  $cronJobCount = $_GET['cronJobCount'];

  $serverDate = date('d-m-y,h:i:a',strtotime($server_date.','.$server_time));
  $cronJobDateTime = date('d-m-y,h:i:a',strtotime($cronJobDateTime,strtotime($regDateTime)));

  if($serverDate == $cronJobDateTime){

    include '../cPanel/function.php';

    #Get general user data
    $res = dbQuery("SELECT current_level,cl_gift_sent_status,status FROM $general_users_table WHERE id = '$generalUserId'");
    $gData = $res['data'][0];
    
    #Get user data
    $res = dbQuery("SELECT first_name,last_name,email,status,cronJob_id FROM $users_table WHERE id = '$userId'");
    $uData = $res['data'][0];
    $cronJobIdsArr = explode(',',$uData['cronJob_id']);
    // print_rp($cronJobIdsArr);
    // die();
    if(
      $gData['current_level'] == '1' AND 
      $gData['cl_gift_sent_status'] == 'pending' AND 
      $gData['status'] == 'active' AND  
      ($uData['status'] == '1' OR $uData['status'] == '4')){

        remove_cron_job(@$cronJobIdsArr[$cronJobCount]);
        unset($cronJobIdsArr[$cronJobCount]); 

        require_once('../plugins/PHPMailer_v5.1/class.phpmailer.php'); //library added in download source

        #If it's last cron job then de-active user account and sent email for notify 
        if($cronJobCount == '4'){
          include "login/get/cronjobEmailTemplate/checkSendGiftAfterRegistrationEmailTemplateLast.php";
          dbQuery("
            UPDATE $users_table SET cronJob_id = '', status = '2' WHERE id = '$userId';
            UPDATE $general_users_table SET status = 'in_active' WHERE id = '$generalUserId';
          ");
        }else{
          include "login/get/cronjobEmailTemplate/checkSendGiftAfterRegistrationEmailTemplate.php";
          dbQuery("UPDATE $users_table SET cronJob_id = '".implode(',',$cronJobIdsArr)."' WHERE id = '$userId'");
        }//End if condition

 
      }else{
        #Remove all Cron Jobs
        foreach($cronJobIdsArr as $v){
          $res = remove_cron_job($v);
          // print_rp($res);
        }//End foreach


      //   function setTimeout($fn, $timeout){
      //     // sleep for $timeout milliseconds.
      //     sleep(($timeout/1000));
      //     $fn();
      // }

      //   setTimeout(remove_cron_job((int) $cronJobIdsArr[0]), 3000);
      //   setTimeout(remove_cron_job((int) $cronJobIdsArr[1]), 3000);
      //   setTimeout(remove_cron_job((int) $cronJobIdsArr[2]), 3000);
      //   setTimeout(remove_cron_job((int) $cronJobIdsArr[3]), 3000);
      //   setTimeout(remove_cron_job((int) $cronJobIdsArr[4]), 3000);

        // $res = remove_cron_job($cronJobIdsArr[0]);
        // print_rp($res);
        // sleep(300);
        // $res = remove_cron_job($cronJobIdsArr[1]);
        // print_rp($res);
        // sleep(300);
        // $res = remove_cron_job($cronJobIdsArr[2]);
        // print_rp($res);
        // sleep(300);
        // $res = remove_cron_job($cronJobIdsArr[3]);
        // print_rp($res);
        // sleep(300);
        // $res = remove_cron_job($cronJobIdsArr[4]);
        // print_rp($res);

        dbQuery("UPDATE $users_table SET cronJob_id = '' WHERE id = '$userId'");
      }//End if condition

    }//End if condition Date Compare

?>