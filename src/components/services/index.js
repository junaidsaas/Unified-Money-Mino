/*eslint-disable no-useless-escape*/
/*eslint-disable no-unreachable*/

//import React from 'react';
//import { Link } from 'react-router-dom';

import axios from 'axios';
import { notification, message } from 'antd';
import moment from 'moment';


export const HTTP = (method, url, data, raffData, hideErrorMsg = false) => {
  url = window.domainPathUMM + '/apis/index.php' + url;
  if (data) {
    const postObj = new FormData();
    let fileArr = [];//After saparating files delete files object from main object
    Object.keys(data).forEach(function (key) {
      data[key] = data[key] ? data[key] : '';//Reset null to empty string
      //If it's found uploadable file object then set file upload array
      if (typeof (data[key]) === 'object') {
        Object.keys(data[key]).map(item => {
          if (data[key][item]['uid']) {
            fileArr.push(key);
            var colName = (data[key].length > 1) ? key + '_' + item : key;
            postObj.append(colName, data[key][item].originFileObj, data[key][item]['name']);
          }//End if condition
          return false;
        });
      }//End if condition
      //Delete file object from main content object              
      fileArr.filter((x, i, a) => a.indexOf(x) === i); //Make array unique
      fileArr.forEach(item => { delete data[item]; })
      //If it's get undefined type then set value as empty string
      if (typeof (data[key]) === 'undefined') { data[key] = ''; }
      postObj.append(key, data[key]);
    });//Appending data in postObj
    data = postObj;
  }//End if condition for post with files if available

  return axios({
    method, url, data,
    //Send browser cookies created by php session (withCredentials: true)
    //If you remove this then php session will not be pass to another php page
    withCredentials: true,
  }).then(res => {
    //console.log(res.data);
    res = res.data;
    if (raffData) { console.log(res); }//Show raff data in console
    if (res.consoleLog) {
      console.log(url);
      console.log(res);
    }//End if condition
    if (res.status) {
      return HandelRequest(res, 200, url);
    } else {
      return hideErrorMsg ? false : HandelRequest(res, 400, url);
    }//End if condition
  }).catch(error => {
    return hideErrorMsg ? false : HandelRequest(error, 404, url);
  });
}//End function
export const HandelRequest = (res, statusCode, url = '') => {
  // console.log(res,statusCode);
  if (statusCode === 200) {
    if (res.duplicateData) {
      notification[res.notifyType || 'info']({ message: res.infoTitle || 'Info', description: res.infoMsg || 'Data already exists', duration: res.infoDuration || 5 });
      return false;
    } else {
      /** If it's allow to show message/notification */
      if (res.successNotify) {
        if (res.successNotifyType === 'notify') {
          notification[res.notifyType || 'success']({ message: res.successTitle || 'Success', description: res.successMsg || 'Request has been completed.', duration: res.successDuration || 5 });
        } else {
          message.success(res.successMsg || 'Request has been completed.', res.successDuration || 5);
        }//End if condition
      }//End if condition
      return res;
    }//End if condition
  }//End if condition for statusCode 200
  console.log(statusCode);
  if (statusCode === 400) {
    console.log(url);
    console.log(res);
    /** If it has database error then redirect to Error page*/
    if (res.errorType === 'db-error') {
      window.location.href = "#/error";
      /** If it has session error then popup login screen*/
    } else if (res.errorType === 'session-error') {
      window.sessionExpire = true;
      return false;
    } else {
      /** Define the notify type as message/notification */
      if (res.errorNotifyType && res.errorNotifyType === 'message') {
        message.error(res.errorMsg || 'There are some error.', res.errorDuration || 10);
      } else {
        notification[res.notifyType || 'error']({ message: res.errorTitle || 'Error', description: res.errorMsg || 'There are some error', duration: res.errorDuration || 10 });
      }//End if condition
      return false;
    }//End if condition
  }//End if condition for statusCode 400

  if (statusCode === 404) {
    //console.log(res);
    //console.log(url);
    notification[res.notifyType || 'error']({
      message: 'Error: Could not connect to Host',
      description: 'Please check your internet connection and try again',
      duration: 10,
      style: { width: 450, marginLeft: 335 - 400 },
    });
    return false;
  }//End if condition for statusCode 404
}//End function

export const RandomAlphaNumber = (count = false, upperCase = false) => {
  if (!count) { count = 5; }
  let text = "";
  let possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (var i = 0; i < count; i++) { text += possible.charAt(Math.floor(Math.random() * possible.length)); }
  if (upperCase) {
    return text.toUpperCase();
  } else {
    return text;
  }//End if condition
}//End function

export const Encode64 = (input) => {
  input = escape(input);
  var keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var output = "";
  var chr1, chr2, chr3 = "";
  var enc1, enc2, enc3, enc4 = "";
  var i = 0;
  do {
    chr1 = input.charCodeAt(i++);
    chr2 = input.charCodeAt(i++);
    chr3 = input.charCodeAt(i++);
    enc1 = chr1 >> 2;
    enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
    enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
    enc4 = chr3 & 63;
    if (isNaN(chr2)) {
      enc3 = enc4 = 64;
    } else if (isNaN(chr3)) {
      enc4 = 64;
    }
    output = output + keyStr.charAt(enc1) + keyStr.charAt(enc2) + keyStr.charAt(enc3) + keyStr.charAt(enc4);
    chr1 = chr2 = chr3 = "";
    enc1 = enc2 = enc3 = enc4 = "";
  } while (i < input.length);
  return output;
}//End function

export const Decode64 = (input) => {
  if (!input) { return false; }
  var keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var output = "";
  var chr1, chr2, chr3 = "";
  var enc1, enc2, enc3, enc4 = "";
  var i = 0;
  // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
  var base64test = /[^A-Za-z0-9\+\/\=]/g;
  if (base64test.exec(input)) {
    alert("There were invalid base64 characters in the input text.\n" +
      "Valid base64 characters are A-Z, a-z, 0-9, '+', '/',and '='\n" +
      "Expect errors in decoding.");
  }
  input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
  do {
    enc1 = keyStr.indexOf(input.charAt(i++));
    enc2 = keyStr.indexOf(input.charAt(i++));
    enc3 = keyStr.indexOf(input.charAt(i++));
    enc4 = keyStr.indexOf(input.charAt(i++));
    chr1 = (enc1 << 2) | (enc2 >> 4);
    chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
    chr3 = ((enc3 & 3) << 6) | enc4;
    output = output + String.fromCharCode(chr1);
    if (enc3 !== 64) {
      output = output + String.fromCharCode(chr2);
    }
    if (enc4 !== 64) {
      output = output + String.fromCharCode(chr3);
    }
    chr1 = chr2 = chr3 = "";
    enc1 = enc2 = enc3 = enc4 = "";
  } while (i < input.length);
  return unescape(output);
}//End function

export const SaveArrLocalStorage = (arr, redirect = false, storageName = false, rootRedirection = false) => {
  let storageData = CheckStorageOrCreate();
  //If storageName is available then use is otherwise create it.
  if (!storageName) { storageName = RandomAlphaNumber(6, true); }
  storageData[storageName] = arr;
  localStorage.setItem(window.appLocalStorage, Encode64(JSON.stringify(storageData)));
  if (redirect) {
    if (rootRedirection) {
      window.location.href = "/#/" + redirect + "/" + storageName;
    } else {
      window.location.href = "/#/e/" + redirect + "/" + storageName;
    }//End if condition
  } else {
    return storageName;
  }//End if condition
}//End function

export const LoadArrLocalStorage = (storageName, redirect = true, routeName = false) => {
  let storageData = CheckStorageOrCreate();
  if (!storageData[storageName]) {
    if (redirect) {
      routeName ? window.location.href = "/#" + routeName : window.history.go(-2);
    }//End if condition
    return false;
  }
  return storageData[storageName];
}//End function

export const SetUserData = (userData) => {
  let storageData = CheckStorageOrCreate();
  storageData.ud = userData;
  storageData = Encode64(JSON.stringify(storageData));
  localStorage.setItem(window.appLocalStorage, storageData);
}//End function

export const GetUserData = () => {
  return JSON.parse(Decode64(localStorage.getItem(window.appLocalStorage))).ud;
}//End function

export const SetUserSetting = (userSetting) => {
  let storageData = CheckStorageOrCreate();
  storageData.ud.st = userSetting;
  storageData = Encode64(JSON.stringify(storageData));
  localStorage.setItem(window.appLocalStorage, storageData);
}//End function

export const GetUserSetting = () => {
  return JSON.parse(Decode64(localStorage.getItem(window.appLocalStorage))).ud.st;
}//End function

/*Check Storage is just inner function for services to check main app storage is created or not
If is not created the create it with empty object*/
export const CheckStorageOrCreate = () => {
  let storageData = Decode64(localStorage.getItem(window.appLocalStorage));
  storageData = (storageData ? JSON.parse(storageData) : {});
  return storageData;
}//End function

export const AccessControl = (ubac_id) => {
  var permissions = GetUserData().pc;
  if (!permissions) { return false; }
  if (permissions.trim() === 'all') { return true }
  permissions = permissions.split(',');
  for (var i = 0; i < permissions.length; i++) {
    if (ubac_id === parseInt(permissions[i], 0)) { return true; break; }//end if condition
  }//End for loop
  return false;
}//end function

export const GetCurrentYear = () => {
  const dt = new Date();
  return dt.getFullYear();
}//End function

export const UpdateRowInList = (row, listArr, idName = 'id') => {
  listArr = [...listArr];
  var dataIndex = listArr.findIndex(x => x[idName] === row[idName]);
  listArr[dataIndex] = { ...listArr[dataIndex], ...row };
  //console.log(listArr);
  return listArr;
}//End function

export const InsertRowInList = (row, listArr) => {
  if (listArr) {
    listArr = [...listArr];
    row.key = (listArr.length + 1);//Total key of list +1
    listArr.unshift(row);
  } else {
    listArr = [row];
  }//End if condition
  return listArr;
}//End function

export const DeleteRowFromList = (listArr, idValue) => {
  listArr = [...listArr];
  var dataIndex = listArr.findIndex(x => x['id'] === idValue);
  delete listArr[dataIndex];
  return listArr;
}//End function

export const GetIndexFromArray = (arr, colName, colValue) => {
  arr = [...arr];
  return arr.findIndex(x => x[colName] === colValue);
}//End function

export const RemoveEmptyFromArray = (arr) => {
  return arr.filter((el) => { return el != null });
}//End function

export const SortArrayById = (arr) => {
  return arr.sort((a, b) => {
    return a.id - b.id
  });
}//End function

export const SetDatePicker = (date, format = 'DD-MM-YYYY', addDays = false) => {
  if (addDays) {
    return moment(date, format).add(parseInt(addDays, 0), 'days')
  } else {
    return moment(date, format);
  }//End if condition
}//End function

export const GetCurrentDate = (format = false) => {
  if (!format) { format = 2; }
  if (format === 1 || format === '1') { format = 'YYYY-MM-DD'; }
  if (format === 2 || format === '2') { format = 'MMM Do YYYY'; }
  return moment().format(format);
}//End function

export const GetCurrentTime = (format = 'hh:mm:ss A') => {
  return moment().format(format);
}//End function


export const GetObjectFromArr = (value, equalTo, arr) => {
  if (!arr) return {};
  let ret = arr.find((data) => data[equalTo] === value);
  if (ret) {
    return ret
  } else {
    return {};
  }//End if condition
}//End function

export const SortObjectAscending = (object) => {
  return Object.entries(object).sort().reduce((_sortedObj, [k, v]) => ({ ..._sortedObj, [k]: v }), {});
}//End function


export const FormatDate = (date, format = 'DD-MM-YYYY') => {
  return moment(date).format(format);
}//End function

export const FormatNumber = (value, float = false) => {
  if (value) {
    value = value.toString().replace(/[,]/g, "");//Remove comma(s) if available
    value = parseFloat(value);//Convert number to float
    var attr = {};
    if (value.toString().indexOf('.') === -1) {
      attr = float ? { minimumFractionDigits: 2 } : {};
    }//End if condition
    // , { maximumFractionDigits: 2 }
    return value ? value.toLocaleString(navigator.language, attr) : '';
  } else {
    return false;
  }//End if condition
}//End function

export const arraySum = (arr) => {
  return arr.reduce((a, b) => parseFloat(a) + parseFloat(b), 0);
}//End function

export const singleObjSum = (obj) => {
  /*obj = {
    1:200,
    2:400,
    3:500
  }*/
  let data = 0;
  Object.keys(obj).map(item => { data = data + obj[item]; })
  return data;
}//End function

export const arraySumByProperty = (arr, property, decimalCount = false, isJSONStringify = false) => {
  if (!arr) { return false }
  //console.log(arr);
  if (isJSONStringify) { arr = JSON.parse(arr); }
  let res = arr.reduce(function (sum, current) { return sum + (current[property] ? parseFloat(current[property]) : 0); }, 0);
  //console.log(res);
  if (decimalCount) { res = Number(res.toFixed(decimalCount)) }
  return res;
}//End function

export const multidimensionalArraySeparateInstance = (arr) => {
  const res = [];
  if (!arr) { return []; }
  arr.forEach(e => { res.push({ ...e }) })
  return res;
}//End function

export const arrayResetIndex = (arr) => {
  return arr.filter((_, index) => arr.hasOwnProperty(index));
}//End function

export const isJSON = (data) => {
  try {
    JSON.parse(data);
  } catch (e) { return false; }
  return true;
}//End function

export const contractItemFieldValueSet = (id, itemObj, originObj, oldVariety, varietyCallBack) => {
  var dataIndex = itemObj.item.findIndex(x => x.id === id);
  let varietyFieldValue = '';
  let originFieldValue = '';
  let res = {
    disableVarietyField: false,
    disableOriginField: false
  };
  //Set Variety Field
  if (itemObj.variety[dataIndex].variety_title !== '-') {
    varietyFieldValue = itemObj.variety[dataIndex].id;
    oldVariety = null;
    res = { ...res, disableVarietyField: true }
  } else {
    !oldVariety && varietyCallBack(id.split('%')[0], true);
    varietyFieldValue = '';
  }//Ed if condition
  //Set Origin Field
  if (itemObj.origin_hold[dataIndex].origin !== '-') {
    itemObj.origin = itemObj.origin_hold;
    originFieldValue = itemObj.origin[dataIndex].id;
    res = { ...res, disableOriginField: true }
  } else {
    itemObj.origin = originObj
    originFieldValue = '';
  }//End if condition
  res = { ...res, itemObj, originFieldValue, varietyFieldValue, oldVariety }
  return res;
}//End function

export const setFormStateValues = (state, fieldName, fieldValue) => {
  if (fieldValue === 'delete') {
    delete state[fieldName];
  } else {
    state[fieldName] = fieldValue;
  }
  return state;
}//End function

export const FileDownload = (path, fileName) => {
  var element = document.createElement('a');
  element.setAttribute('href', path);
  element.setAttribute('target', '_blank');
  element.setAttribute('download', fileName);
  element.style.display = 'none';
  document.body.appendChild(element);
  //console.log(element);
  element.click();
  document.body.removeChild(element);
}//End function

export const RemoveCurrentIdDataFromArr = (id, arr, value) => {
  arr = [...arr];
  //console.log(catList);
  arr.forEach((i, k) => {
    if (id === i[value]) { delete arr[k]; }
  });
  return arr;
}//End function

export const CopyData = (id, msg = 'Copied') => {
  /* Get the text field */
  var copyText = document.getElementById(id);
  /* Select the text field */
  copyText.select();
  copyText.setSelectionRange(0, 99999); /* For mobile devices */
  /* Copy the text inside the text field */
  document.execCommand("copy");
  /* Alert the copied text */
  // alert("Copied the text: " + copyText.value);
  message.success(msg);
}//End function

export const StatusSeparateData = (data, statusList) => {
  let newData = [];
  newData['all'] = [];
  data.forEach(i => {
    statusList.forEach(s => {
      if (i.status === s.name) {
        if (!newData[s.name]) { newData[s.name] = []; }

        //Set keys
        var i_all = { ...i };
        if (newData[s.name].length > 0) {
          i.key = newData[s.name][newData[s.name].length - 1]['key'] + 1;
        } else {
          i.key = 1;
        }//End if condition

        newData[s.name].push(i);
        newData['all'].push(i_all);
      }//End if condition
    })
  });
  return newData;
}//End function

export const ListKeyReset = (arrList) => {
  var i = 1;
  arrList.forEach((s, a) => {
    arrList[a].key = i;
    i++;
  })
  return arrList;
}//End function

export const CapitalizeEachWord = (text) => {
  return text.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
}//End function

// export const StringToHTML = (str) => {
//   var dom = document.createElement('div');
// 	dom.innerHTML = str;
// 	return dom;
// }//End function