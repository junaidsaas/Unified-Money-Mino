<?php
  
  $data = dbQuery("
    SELECT 
    $users_table.id,
    $users_table.first_name,
    $users_table.last_name,
    $users_role_table.id AS role_id, $users_role_table.role AS role_name, $users_status_table.status AS status_name
    FROM $users_table   
    INNER JOIN $users_role_table  
    ON $users_table.role = $users_role_table.id
    INNER JOIN $users_status_table  
    ON $users_table.status = $users_status_table.id
    WHERE $users_table.id != '$session_user_id'
    ORDER BY $users_table.id
    LIMIT 5
  ",array('reverse' => true));
  //$users_table.inserted_by = '$session_user_id' AND 
  echo json_encode($data);
?>
