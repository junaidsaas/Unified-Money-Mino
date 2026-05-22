<?php
  $res = dbQuery("UPDATE $general_users_table SET rec_btn_toggle_at_bar = 'true' WHERE id = '$session_general_user_id'");
  echo json_encode($res);
?>