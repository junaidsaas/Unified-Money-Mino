<?php

  if(!isset($_POST)){die();}

  //$_POST['permission_ref_ids'] = implode(",",$_POST['permission_ref_ids']);

  if($_POST['linkWithSP']){
    unset($_POST['linkWithSP']);
    $_POST['linkRole'] = 'SPW';
  }//End if condition

  unset($_POST['check_all']);
  if(@$_POST['hideForOthers']){
    $_POST['hideForOthers'] = 'true';
  }else{
    $_POST['hideForOthers'] = '';
  }//End if condition
  //print_r($_POST);exit();

  $res = dbQuery('post',$_POST,$users_role_table);
  
  $res['successNotify'] = true;
  if(@$_POST['id']){
    $res['successMsg'] = "Role has been updated successfully.";
  }else{
    $res['successMsg'] = "Role has been added successfully.";
  }//End if condition

  echo json_encode($res);
  
 ?>