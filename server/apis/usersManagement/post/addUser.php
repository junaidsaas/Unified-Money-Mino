<?php

  
  if(!isset($_POST)){die();}
    
  #Check if user already exists or not -------------//
  $em = dbQuery("SELECT email FROM $users_table WHERE email = '".$_POST['email']."'");
  $em = $em['data'][0]['email'];
  if(isset($em)){
    $res = array();
    $res['status'] = false;
    $res['errorNotifyType'] = 'notify';
    $res['errorMsg'] = "User already exists";
    echo json_encode($res);
    die();
  }//End if condition
  #------------------------------------------------//

  $_POST['full_name'] = split_name($_POST['full_name']);
  $_POST['first_name'] = $_POST['full_name'][0];
  $_POST['last_name'] = $_POST['full_name'][1];
  unset($_POST['full_name']);

  $_POST['approve_status'] = 'true';
  $res = dbQuery('post',$_POST,$users_table);

  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "User has been updated successfully";
  }else{
    $res['successMsg'] = "User has been added successfully";
  }//End if condition

  echo json_encode($res);

?>