<?php
  
  if (!isset($_POST)) {die();}
  // print_r($_POST);die();
  if($session_general_user_id){
    $_POST['client_ref_id'] = $session_general_user_id;
    $status = 'question';
  }else{
    $_POST['admin_ref_id'] = $session_user_id;
    $status = 'answered';
  }//End if condition
  $res = dbQuery('post',$_POST,$ticket_conversation_table);

  if($res['status']){
    $update = array('id' => $_POST['ticket_ref_id'], 'status' => $status);
    dbQuery('post',$update,$ticket_generation_table);
    $data = dbQuery("SELECT general_user_ref_id,CONCAT(first_name,' ',last_name) AS name, profileImage AS profile_img FROM $users_table WHERE id = '$session_user_id'");
    $data = $data['data'][0];
    $data['profile_img'] = $data['profile_img'] ? $domainPath."/uploads/user_profiles/".$data['profile_img'] : '';
    $data['inserted_date'] = ucfirst(set_date($server_date.$server_time,true));
    $data['message'] = $_POST['message'];

    if($data['general_user_ref_id']){
      $data['badge'] = 'Owner';
      $data['title'] = 'General User';
      $data['color'] = '#5bc0de';
    }else{
      $data['badge'] = 'Operator';
      $data['title'] = 'Staff';
      $data['color'] = '#5cb85c';
    }//End if condition


    #Send email on admin reply
    if (!$data['general_user_ref_id']) {
      $dt = dbQuery("SELECT ref_number,subject,inserted_by FROM $ticket_generation_table WHERE id = '".$_POST['ticket_ref_id']."'");
      $dt = $dt['data'][0];
      $receiverArr = getReceiverArrForEmail($dt['inserted_by']);
      require_once('../plugins/PHPMailer_v5.1/class.phpmailer.php'); //library added in download source
      include "ticket/post/ticketReplyEmailTemplate.php";
      $content = array(
        'subject' => 'Reply - [Ticket ID: ' . $dt['ref_number'] . '] ' . $dt['subject'],
        'body' => $emailMsg,
        'plaintext' => 'This is the plain text version of the email content',
      );
      $res['emailStatus'] = emailPHPMailer($companyDetails['emailSender']['support'], $receiverArr, $content);
    } //End if condition



    $data['key'] = rand();
    $res['data'] = $data;
  }//End if condition
  
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  $res['successMsg'] = 'Message has been sent successfully';
  echo json_encode($res);
?>