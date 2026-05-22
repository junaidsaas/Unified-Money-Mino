<?php
  
  //$DIRECT_ACCESS_PAGE = 'true';
  //include "./confirmationEmailTemplate.php";

  $email = trim(encrypt_decrypt('decrypt',$_GET['e']));
  $session = $_GET['s'];

  #Explode id and email
  $uData = explode('=>',$email);
  // print_r($uData);die();
  
  $res = dbQuery("UPDATE $users_table SET status = '1' WHERE id = '".$uData[0]."' AND email = '".$uData[1]."'");

  #Send email to sponsor
  if($res['status']){
    $sponsorId = dbQuery("
      SELECT gt.sponsor_ref_id
      FROM $users_table AS ut
      LEFT JOIN $general_users_table AS gt ON ut.general_user_ref_id = gt.id
      WHERE ut.id = '".$uData[0]."'
    ");
    $sponsorId = @$sponsorId['data'][0]['sponsor_ref_id'];
    if($sponsorId){
      $receiverArr = getReceiverArrForEmail($sponsorId,true);
      $currentUser = getReceiverArrForEmail($uData[0]);
      // echo $sponsorId;
      // print_rp($receiverArr);
      // print_rp($currentUser);
      
      // if($_SERVER['HTTP_HOST'] == 'localhost'){
      //   require_once '../../server/plugins/PHPMailer_v5.1/class.phpmailer.php'; //library added in download source
      //   include '../../server/apis/login/get/verifyEmailTemplateForSponsor.php';
      // }else{
      //   require_once '../server/plugins/PHPMailer_v5.1/class.phpmailer.php'; //library added in download source
      //   include '../server/apis/login/get/verifyEmailTemplateForSponsor.php';
      // }//End function
    
    }//End if condition
  }//End if condition

  // die();
  if(!$session){$session = 'e';}
  $res['redirectPath'] = $redirectPath."/thankYou/$session";
  $res['redirectPathError'] = $redirectPath."/error";
  if(!@$avoid_json_res){
    echo json_encode($res);
  }//End if condition

?>