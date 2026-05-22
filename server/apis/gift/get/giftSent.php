<?php

$res = dbQuery("
    SELECT
    CONCAT(ut.first_name,' ',ut.last_name,' (',ut.username,')') AS name, ut.contact_number,ut.email,
    CONCAT('Level ',gt.sent_on_level) AS sent_on_level,CONCAT('$',gt.amount) AS amount, gt.status
    FROM $gift_table AS gt
    INNER JOIN $users_table AS ut ON gt.receiver_ref_id = ut.general_user_ref_id
    WHERE gt.sender_ref_id = '$session_general_user_id' ORDER BY gt.id DESC
  ");
  // bd.name AS board_name
  // INNER JOIN $dropdown_board_list_table AS bd ON gt.board_ref_id = bd.id

echo json_encode($res);
