//	Report a Troll ver.0.1
//	  Usage: RportTroll.js <Thread URL>
//
//  On the JaneXeno
//    Commnad name: /<command name>, need "/" on the top of command name
//     Command: wscript "$BASEPATHScript/ReportTroll.js" "$URL"

//	Version history
//	  0.1: Initial release

/* References
	スレッド一覧 | 対策
	https://taisaku.5ch.io/
  <form method="post" action="/reports">
  <label for="url">スレッドURL</label>
  <input type="url" id="url" name="url" required="required" maxlength="2048">
  <div class="cf-turnstile" data-sitekey="0x4AAAAAAGAM1-kMow91t340" data-action="report">
  <div><div><template shadowrootmode="closed">
  <iframe src="https://challenges.cloudflare.com/cdn-cgi/challenge-platform/h/b/turnstile/f/av0/rch/7j0fg/0x4AAAAAAGAM1-kMow91t340/auto/fbE/new/normal?lang=auto" allow="cross-origin-isolated; fullscreen; autoplay; keyboard-map; gamepad; xr-spatial-tracking" sandbox="allow-same-origin allow-scripts allow-popups" id="cf-chl-widget-7j0fg" title="Cloudflare セキュリティチャレンジを含むウィジェット" tabindex="0" style="border-width: medium; border-style: none; border-color: currentcolor; border-image: none; overflow: hidden; width: 300px; height: 65px; max-width: 100%;"></iframe>
  </template></div>
  <input type="hidden" name="cf-turnstile-response" id="cf-chl-widget-7j0fg_response" value="1.9f67gNtaWkU42ROEvtu-DDGljuulx7vAQBTEEdzVpjA-i4NHsezphqR0X8dkUC7QKs8AmiHYE_2uoZNRSi_Yksf3KQ_VLMG_G3O0He4JGku-sgMd7F4II2IhWfdic1g0S2h4OTmkSoHHA9LBxhCWUucISDPZu0siHmFi2DiqaRLXJueA9ohiNz3w4P6eda2z8ILWfRbFxUiwq15IgKcRFULXbTkVmxqjI5yl07jWRi_FBbI6-8Pi2Qg5WP8WhhcOjzQRHO5wBynXgJVtUwN87OOGdjb2XvIo6IPsmwc-6Q17-jaj8e_UA9uE7jaa5x3NSlo6lwFiUW1cH3IkWrEwBB5VFoMwX-cm2VxhUOyYqIDJWUOcjEk5aowfPwdpX3XtTvSTdUIr0b5I0ueN5z3XfFgySwN4Wcl3rZ8GkxxPI6N8zuBEMmLkQoNmNY8RX37mdhH3YkdUVapbU_2_GSP17beP0taET7FXtwEtJOhSksNR-6p2RYKvooSmqPgIlqqFdpeNolwdo97A9uOYJoFm1W67IxLqp3W9mjsv-M-Q3aMRaGP-mmr4OTkFb2j3fgjJJnBA_aUBp1WQaqNK7OAZkpgQmX4t-tmBzkObxuIQJDmAh6pkNsgGf3QvTjNxdCjm3cdCwvOrWhIl9BiuhIM3oA.ziZwBx-f77mi2-o7pnmgKA.a9b05ca9ac2a0264c6266851a0cbef916b102a3be7866bdacff498a8be1ccb89" style="font-family: emojeeeeee, emojiiiiii, sans-serif;"></div></div>
  <button type="submit">通報する</button></form>

*/

var ReportTroll = {
  Version: 0.1,

  ScrNameWinTitle: "荒らし報告Script",
  ScrNameUserAgent: "ReportTroll.Js",
  //RsltHtmlFileName: "ReportTroll.html",

  // Troll thread report site's parameters
  formSite: "https://taisaku.5ch.io/",
  //formAction: "reports",
  dialogMsg0: "このスレッドの URL ",
  dialogMsg1: "\nをクリップボードにコピーし、荒らし報告ページ ",
  dialogMsg2: " を Webブラウザで表示しますか？",

  Exec: function() {
    this.initialize();
	  this.chkTargetUrl();
/*
    this.createForm();
    this.postForm(this.url, this.dat, this.resultHTML);
    this.sendResult(this.resultHTML);
*/
    if (!this.dispMessage())
      return;
    this.cpyTargetUrl();
    this.Shell.Run(this.formSite);
  },

  initialize: function() {
    //this.clpbrd = WScript.CreateObject("htmlfile");
    this.Shell = WScript.CreateObject("WScript.Shell");
    this.WinTitle = this.ScrNameWinTitle + " (" + WScript.ScriptName +
                    " ver." + this.Version + ")";
/*
    this.getWindowsInfo();
    this.getWindowsVersion();
    this.UserAgent = "Monazilla/1.00 " + this.ScrNameUserAgent + "/" + this.Version +
    " Windows/" + this.WinVersion;
    this.setupHttpReq();
    var scrFolder = WScript.ScriptFullName.substring(0, WScript.ScriptFullName.lastIndexOf("\\"));
    this.resultHTML = scrFolder + "//" + this.RsltHtmlFileName;
*/
    this.dialogMsg = this.dialogMsg0 + this.ThreadUrl + this.dialogMsg1 +
                     this.formSite + this.dialogMsg2;
    this.ErrMsg = "";
  },
  //      Solved: Read/write registry values in javascript | Experts Exchange
  //      https://www.experts-exchange.com/questions/22601573/Read-write-registry-values-in-javascript.html
  //      registry - HKLM\Software\Microsoft\Windows NT\CurrentVersion: What's the difference between CurrentBuild and CurrentBuildNu mber? - Stack Overflow
  //      https://stackoverflow.com/questions/37877599/hklm-software-microsoft-windows-nt-currentversion-whats-the-difference-between
  //      テクニック.1 - 更新管理に役立つバージョン、ビルド情報の取得
  //      https://www2.say-tech.co.jp/special/ryo-yamaichi/tec-001
/*
  getWindowsInfo: function() {
    var regVersionInfo = {
      regKeyRoot: "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\",
      regKeyTbl: [
      "CurrentBuild",              // Actual system build number
      "CurrentBuildNumber",        // Compatibility mode build number
      "CurrentMajorVersionNumber", // Windows major version number
      "CurrentMinorVersionNumber", // Windows minor version number
      "CurrentVersion",            // Windows version number, OLD
      "DisplayVersion",            // 2xHx
      "EditionID",                 // Professional/Home
      "ProductName",               // Windows xx Pro/Home
      "ReleaseId",                 // 200x
      "UBR"                        // Update Build Revision
      ]
    };
    var regKey = "";
    this.WindowsInfo = {};
    for (var i = 0; i < regVersionInfo.regKeyTbl.length; i++) {
      regKey = regVersionInfo.regKeyRoot + regVersionInfo.regKeyTbl[i];
      this.WindowsInfo[regVersionInfo.regKeyTbl[i]] = this.Shell.RegRead(regKey);
    }
    // ProductFullName
    this.WindowsInfo.ProductFullName = this.WindowsInfo.ProductName;
    if (this.WindowsInfo.DisplayVersion)
      this.WindowsInfo.ProductFullName += " " + this.WindowsInfo.DisplayVersion;
    else
      this.WindowsInfo.ProductFullName += " " + this.WindowsInfo.ReleaseId;
    // FullVersionNumber
    if (this.WindowsInfo.CurrentMajorVersionNumber)
      this.WindowsInfo.FullVersionNumber =
        this.WindowsInfo.CurrentMajorVersionNumber + "." +
        this.WindowsInfo.CurrentMinorVersionNumber;
    else
      this.WindowsInfo.FullVersionNumber = this.WindowsInfo.CurrentVersion;
    // FullBuildNumber
    this.WindowsInfo.FullBuildNumber = this.WindowsInfo.CurrentBuild;
    if (this.WindowsInfo.UBR)
      this.WindowsInfo.FullBuildNumber += "." + this.WindowsInfo.UBR;
  },
  getWindowsVersion: function() {
  // ref. windows - Find OS Name/Version using JScript - Stack Overflow
  //      https://stackoverflow.com/questions/351282/find-os-name-version-using-jscript
  //  var objWMISrvc = GetObject("winmgmts:\\\\.\\root\\CIMV2");
  //  var enumItems = new Enumerator(
  //    objWMISrvc.ExecQuery("Select * From Win32_OperatingSystem"));
  //  var sys = enumItems.item();
  //  this.winVersion = sys.Version;
    this.WinVersion = this.WindowsInfo.FullVersionNumber + "." +
      this.WindowsInfo.FullBuildNumber;
  },
  setupHttpReq: function() {
    // ref. XMLHttpRequest を作成する (mixi 日記アーカイブ)
    //      https://loafer.jp/mixi/diary/class.xsp?2006-07-20-22-26
    var httpProgIdWinHttpTbl = [
    {ProgID: "WinHttp.WinHttpRequest.5.1", WinHttp: true}, // XP, 2K Pro SP3, Server 2003, 2K server SP3 or later
    {ProgID: "Msxml2.ServerXMLHTTP.6.0", WinHttp: true},   // unknown
    {ProgID: "Msxml2.ServerXMLHTTP.3.0",WinHttp: true},    // unknown
    {ProgID: "Msxml2.XMLHTTP.6.0", WinHttp: false},        // unknown
    {ProgID: "Msxml2.XMLHTTP.3.0", WinHttp: false}         // unknown
    ];
    for (i = 0; i < httpProgIdWinHttpTbl.length; i++) {
      try {
        this.httpReq = new ActiveXObject(httpProgIdWinHttpTbl[i].ProgID);
        this.useWinHttp = httpProgIdWinHttpTbl[i].WinHttp;
        break;
      } catch (e) {
        if (httpProgIdWinHttpTbl.length == i + 1)
          throw e;
      }
    }
    var TIME_OUT = 3000; // 3000 msec
    if (this.useWinHttp) {
      this.httpReq.setTimeouts(TIME_OUT, TIME_OUT, TIME_OUT, TIME_OUT);
    } else {
      this.httpReq.timeout = TIME_OUT;
      this.httpReq.ontimeout = function() {
        this.ErrMsg = "サーバーからの応答がありません";
        this.DispErr();
      }
    }
  },
  httpReqOnError: function(e, msg) {
    // ref. スクリプトを使用したデータの取得 - Win32 apps | Microsoft Learn
    // https://learn.microsoft.com/ja-jp/windows/win32/winhttp/retrieving-data-using-script
    this.ErrMsg = msg + "\n";
    this.ErrMsg += e + "\n";
    this.ErrMsg += "WinHTTP returned error: " + (e.number & 0xffff).toString() + "\n\n";
    this.ErrMsg += e.description;
    this.DispErr();
  },
  httpReqWaitForResponse: function() {
    if (this.useWinHttp) {
      if (!this.httpReq.WaitForResponse()) {
        this.ErrMsg = "サーバーからの応答がありません";
        this.DispErr();
      }
    } else {
      while (this.httpReq.ReadyState < 4) {}
    }
  },
*/
  chkTargetUrl: function () {
    this.ThreadUrl.replace(/\.5ch\.net/, ".5ch.io");
    var urls = this.ThreadUrl.match(/https:\/\/(([-0-9A-Za-z]+)\.(?:5ch\.io|bbspink\.com))\/test\/read\.cgi\/([-0-9A-Za-z]+)/);
    if (urls) {
      this.folderName = urls[3];
    } else {
      this.ErrMsg = "5ちゃんねる/BBSPINK の掲示板ではありません";
      this.DispErr();
    }
  },
  cpyTargetUrl: function() { // Copy target URL to clipboard
    //this.clpbrd.parentWindow.clipboardData.setData("text", this.ThreadUrl);
    // CAN NOT use clipboardData.setData() on the WScript/WSH,
    // because WScript DO NOT initialize OLE...
    // WSHでIEを使わずにクリップボードを操作 - †MASAYOSHI†のオンラインメモ帳
    // https://masayoshi-9a7ee.hatenablog.com/entry/20141213/1418459994
    // VBScriptで文字列をクリップボードへ入れたい下記コードをWebで探してや... - Yahoo!知恵袋
    // https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14199697579
    var clip = this.Shell.Exec("Clip");
    var stin = clip.stdIn;
    stin.WriteLine(this.ThreadUrl);
    stin.Close();
    while (clip.Status == 0)
      WScript.Sleep(100);
  },
  dispMessage: function() {
    if (this.Shell.Popup(this.dialogMsg, 0, this.WinTitle, 4) == 6)
      return true;
    else
      return false;
  },
/*
  createForm: function() { // Create taisaku.5ch.io form data.
    this.url = this.formSite + this.formAction;
    this.dat = this.ThreadURL;
  },
  postForm: function(url, dat, resultHTML) {
    try {
      this.httpReq.open("POST", url, true);
      this.httpReq.setRequestHeader("User-Agent", this.UserAgent);
      this.httpReq.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
      this.httpReq.send(dat);
    } catch (e) {
      this.httpReqOnError(e, url + " からのレスポンスを取得できませんでした");
    }
    this.httpReqWaitForResponse();
//=============================================================================
// The WinHttp treat strings as Latin-1 for ResponseText in the Content-Type
//header w/o charset parameter.
// The ResponseBody is in some mysterious state.
//Shift_JIS (the original encoding) encoded with UTF-16LE BOM encoding.
//Probably because the HTTP communication is without a "content-type" header,
//the sending site sends it in Shift_JIS,
//and the receiving local side processes it as is with UTF-16LE BOM.
//=============================================================================
    // Ref. www2.wbs.ne.jp/~kanegon/doc/code.txt
    // http://www2.wbs.ne.jp/~kanegon/doc/code.txt
    var strm = new ActiveXObject("ADODB.Stream");
    strm.Type = 1; // adTypeBinary
    strm.Open();
    strm.Write(this.httpReq.ResponseBody);
    strm.Position = 2; // Skip BOM(FF FE), top of the ResponseBody(encoded with UTF-16)
    strm.SaveToFile(resultHTML, 2); // over write, raw HTTP response
    strm.Type = 2; // adTypeText
    strm.Charset = "shift_jis";
    strm.LoadFromFile(resultHTML);
    var tmp = strm.ReadText();
    var resultData = "";
    if (this.IdOrTrip) // Replace hissi Checker's URI string
      resultData = tmp.replace(/\.\.(\/\d{8}\/\w+\.html)/, this.hissiUrlBase + this.hissiIdSearch1 + this.folderName + "$1");
    else
      resultData = tmp.replace(/\.\/(read\.php\/\w+\/\d{8}\/\w+\.html)/g, this.hissiUrlBase + "$1");
    var resultData = strm.ReadText();
    strm.Position = 0; // Reset writing position
    strm.WriteText(resultData);
    strm.SaveToFile(resultHTML, 2); // over write, result HTML
    strm.Close();
  },
  sendResult: function(resultHTML) {
    resultHTML = "\"" + resultHTML + "\""; // Handling local paths containing whitespace characters.
    this.Shell.Run(resultHTML);
  },
*/
  DispErr: function() {
    this.Shell.Popup(this.ErrMsg, 0, this.WinTitle);
    WScript.Quit();
  }
}

var args = WScript.Arguments;
if (args.length < 1) { // Arguments check
  var thisname = WScript.ScriptName;
  var message = "引数の数が足りません！\n\n使用法：\n " + thisname + " 5chのスレッドのURL\n\nJaneXeno のコマンド設定例：\n" + "　/(コマンド名の任意の文字列)\n wscript \"$BASEPATHScript/" + thisname + "\" \"$URL\"";
  WScript.Echo(message);
  WScript.Quit();
}
ReportTroll.ThreadUrl = args(0);
ReportTroll.Exec();