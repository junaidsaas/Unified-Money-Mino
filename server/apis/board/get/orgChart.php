<?php


  $id = @$_GET['user_id'] ? @$_GET['user_id'] : $session_general_user_id;
  $level = $_GET['level'];
  echo json_encode(organizationChartAndTreeView($id,$level));
?>