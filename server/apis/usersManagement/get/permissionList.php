<?php

  
  $data = dbQuery("SELECT id AS value,permission AS label FROM $users_permission_table");
  echo json_encode($data);

?>