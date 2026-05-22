<?php
  $res = array('status' => true);
  $userData = userData('cl_gift_sent_status,last_gift_approve_by_gift_person,rec_btn_toggle_at_bar');
  $res['data']['cl_gift_sent_status'] = $userData['cl_gift_sent_status'];
  $res['data']['last_gift_approve_by_gift_person'] = $userData['last_gift_approve_by_gift_person'];
  $res['data']['rec_btn_toggle_at_bar'] = $userData['rec_btn_toggle_at_bar'];
  $res['data']['amounts'] = get_amounts($session_general_user_id);
  unset($res['data']['amounts']['key']);
  echo json_encode($res);
?>