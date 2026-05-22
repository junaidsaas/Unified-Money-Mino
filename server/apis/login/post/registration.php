<?php
  
  if(!isset($_POST)){die();}
  // createCronJobsOnRegistration('1','1');
  // die();
  // print_r($_POST);die();
  #Check valie email
  if (!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {
    $res = array();
    $res['status'] = false;
    $res['errorTitle'] = 'Invalid Email';
    $res['errorMsg'] = $_POST['email'].' is a valid email address';
    echo json_encode($res);die();
  }//End if condition

  //Checking username
  $username = $_POST['username'];
  $res = dbQuery("SELECT username FROM $users_table WHERE username = '$username'",array('noRecordMsg' => true));
  if($res['status']){
    $res['status'] = false;
    $res['errorTitle'] = 'Not Available';
    $res['errorMsg'] = 'This username is not available, please use another username.';
  }else{
    #Set variables for General user table    
    $_POST['full_name'] = split_name($_POST['full_name']);
    $_POST['first_name'] = $_POST['full_name'][0];
    $_POST['last_name'] = $_POST['full_name'][1];    
    $_POST['status'] = 'active'; //General user status

    $_POST['current_level'] = 1;//Level start from 1
    $_POST['cl_gift_sent_status'] = 'pending';//Initial sent status
    $_POST['cl_gift_received_status'] = 'pending';//Initial received status

    #Set Parent Sponsor Hierarchy 
    if($_POST['sponsor_ref_id'] !== $_POST['sponsor_parent_ref_id']){
      $_POST['sponsor_parent_ref_id'] = $_POST['sponsor_parent_ref_id'].$_POST['sponsor_ref_id'].'=>';
    }else{
      $_POST['sponsor_parent_ref_id'] = $_POST['sponsor_parent_ref_id'].'=>';
    }//End if condition

    $userPass = array('username' => $_POST['username'], 'password' => $_POST['password']);
    unset($_POST['full_name']);
    unset($_POST['username']);
    unset($_POST['password']);
    // print_r($_POST);die();
    #Add General user data
    $res = dbQuery('post',$_POST,$general_users_table);
    if($res['status']){
      #Set variables for User table
      $uPost = array();
      $uPost['general_user_ref_id'] = $res['id'];
      $uPost['first_name'] = $_POST['first_name'];
      $uPost['last_name'] = $_POST['last_name'];
      $uPost['role'] = 2 ;//General User
      $uPost['status'] = 4;//Unverified email
      $uPost['username'] = $userPass['username'];
      $uPost['password'] = $userPass['password'];
      $uPost['email'] = $_POST['email'];
      $uPost['contact_number'] = $_POST['contact_number'];
      // print_r($uPost);die();
      #Add User table
      $res = dbQuery('post',$uPost,$users_table);

      if($res['status']){
        update_sponsor_level($_POST['sponsor_ref_id']);
        if($live_server){
          include '../cPanel/function.php';
          createCronJobsOnRegistration($res['id'],$uPost['general_user_ref_id']);
        }//End if condition
        require_once('../plugins/PHPMailer_v5.1/class.phpmailer.php'); //library added in download source
        $fullName = $_POST['first_name'].' '.$_POST['last_name'];
        $verificationLink = $clientDomainForLink."/verifyEmail.php?e=".encrypt_decrypt('encrypt',$res['id'].'=>'.$_POST['email'])."&s=";
        $receiverArr = array(array('email' => $_POST['email'], 'name' => $fullName));
        include "login/get/confirmationEmailTemplate.php";
        $content = array(
          'subject' => 'Confirm Your Email Address',
          'body' => $emailMsg,
          'plaintext' => 'This is the plain text version of the email content'
        );
        $res['emailStatus'] = emailPHPMailer($companyDetails['emailSender']['noreply'],$receiverArr,$content);
      }//End if condition
    }//End if condition
  }//End if condition
// print_r($res);
  echo json_encode($res);

?>