<?php

  
  $id = $_GET['id'];
  $data = dbQuery("SELECT id,first_name,last_name,email,role,status,username,password FROM $users_table WHERE id = '$id'");
  $data['data'] = $data['data'][0];

  $data['data']['full_name'] = $data['data']['first_name']." ".$data['data']['last_name'];
  unset($data['data']['first_name']);
  unset($data['data']['last_name']);
  unset($data['data']['key']);

  echo json_encode($data);

?>