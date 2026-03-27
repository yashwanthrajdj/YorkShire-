import fs from 'fs';
import path from 'path';
import https from 'https';

const screensDir = path.join(process.cwd(), 'screens');
if (!fs.existsSync(screensDir)) {
  fs.mkdirSync(screensDir, { recursive: true });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Handle redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(download(res.headers.location, dest));
      }
      
      if (res.statusCode !== 200) {
        return reject(new Error('Failed to get ' + url + ' (' + res.statusCode + ')'));
      }

      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

const files = [
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0ujmx-dMwA4Xawf1G8B6r7tjK5t5iEakcMnBK7trhLsBKQ3CK7tL2zgRPHPwsm8WoNAOURqwmY-p5I7o9wIx_KY6y45Wh5rTEDYAAygnbIQaavKJjaZancauG2A6sYtNbjMhR-gKR5lS3CrukGcQpcuv73uuMPrQHkdhh_gNt9AKR_2sFRTCcJSnJI539SllENBp5UOb_9eevCb_CJ3iNe1dV88uJEQsTW_gQATIOmvgsWU-7i5T9dJM920', name: 'menu_shop_screen.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2JjNGVhM2ExNTg3NTQzZmM4MzZmZjRiNDE0ZWJkZjdhEgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'menu_shop_screen.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0uiEcnMa4oIS95_1pW96aotzt_SiYOTZH469pKgp5fHs8PZp01rzIeXJReYPJlwbqpYOS0FzxW5esJCWmx0evq3z98LngniNH8PLg--3AENC8WD_Wt_DcVdbIiZfi5XcHdhAGL19XMgl__-yY4ffGeFOX81GaUzjgXtQ5st9VKdTWX-wopOSAnvcMunj4E8-G921izcDz1MB7MzI8BiT0b2pItCW6hfayugJkV5fIQX7JQA_FG0LS8_7cSo', name: 'product_detail_screen.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2Y4MWViYTFiMzhmYTQxNzRiNDMxOTg2MjkwYTJjNTc0EgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'product_detail_screen.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0ui27SX3ntBvTTyuSEfII6t1V1JbSMID7r6q3lgaxTKQplMrHDuBBUaMQTRxiepjEONAqSrGhLV0qZFEFA0lKXsfEs5osHViRILA01lHeYLc0abEeMTNdSHQ41ku7FE12a2el62vbLItZ2LzYMx7BcDHH4tgjSJS2IR_c_hF4ljsBvXTd1pZIdlLPlb6Nh4baR2vFD4o1KXbvLF2n72rRVGxVID8Hoe1fpDPfdzKEXziRdBIFHM4rdNr_Q', name: 'cart_screen.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQ0YzI3MjFlNjZjMTRjZjM5NzRkYTZhOTA1OGY4YzI1EgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'cart_screen.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0uhGWcLHOC-8ew7r1PnIB8UIJDWIw6cZAnoT36pDAoSvKWYJydPfJr9DFliSCc27pjc3GqdM6QUK2jBq8ahAggls6aRdPa4gb4KTLGzKRhU04ZkkPv1-6GFBG8DQCU0JdKW-FECyFzeCIIxsdyF9vUCpiafAQLZozBXKAEJSMp-CiRdCdPfuFPEJSA6tX9vKRAbrSmnnoG_JixUOz51RRY2QH8AiH0MN0V1pk0rvz79LbsrU53pvP8usOA', name: 'orders_screen.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQ0NmQ3ZGVkZmRhODQyZmM5YzY3N2Y2Y2M5MTE4ZmNiEgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'orders_screen.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0ug_uVAFoQUCM30xjEh3kyoxGAmX8FduyRy8RKVxVgv0y1p6HPoIJL_YcEH5bT3B_iX624CD5Q7FIwNuoIsy-C_nfoPv3BfdgwhCDh8Bui84c2mfnA1EYy1-8a1IH5v8sKUKgm2g3nmnKgTASma4_TRqtvmunjFaOEovWRpmgSUysCDn5c9L6202Bu1s_a-WT8FwP9QSUpkNGYgNHFOpo2sRRanE3emCOVfWljq1XtrvQtAY76HSrYBXyQ', name: 'profile_screen.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzM5NjI5NTU4MjcwMjQ4ZmFhNjFjNmY5MjJjYjIxZmViEgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'profile_screen.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0ugkBPJClHrLKiat-XSDcZJezfkRdpplwPDaV8rL-VIBr3CrEClpdXf9h4n8JRI4UjM73D4qpRpY1Dq_6bqQAgNIlaQat_4cURDjASD6UX2HsXHBcvmCxM3_zDqHADS7ux-cPbTF6tH-nIUTfZ9d6FfnsR2Hk9k6N5BUKFMa7s5tSzVB2gYGm3TlRRthZJHFmsg6cb9h-pH2dipOjnZhyuSEChcV0JcHzZPiFGifIewPoi96rfHPO6JEEQ', name: 'admin_dashboard_v2.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2YzZDEwY2YzNTliODRmMWFiODQwOGQ4ZDFhZjM3ZTJlEgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'admin_dashboard_v2.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0uibSB9Ji3RsVnTII3KaHurej-Iv233c5RNzLUgAwoS4N9tEDYYgyfAw0vkvchkhhU6NwQYKxMB1hdSh0uyqjrjEwgBJmoK1fUjA9NnYK-Aea9IcjOOScBkY0shTz1Mp3Z6vmredpPaknSS72I8CxKVnof2m3WghRQlTVN2fYsXogAspAVPzliSwFRBxkjo2rCHNbUtGISJhz-rk6KTafiEpSFZYZTeE5SuafTqeP5B1ADbOqFQNgS_XpQ', name: 'home_screen_v2.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2UzY2Y4ZTgwYTkzYzQ2MTI5MTJjYTA4ODlkZDFjNWY0EgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'home_screen_v2.html' },
  { url: 'https://lh3.googleusercontent.com/aida/ADBb0uhmFVDyJB8RtsNGHJ_2r5DlLCh5CQjr-WHlDNbRqptKuuD6I2J1S_6XFNF7ciCCeqADOCjHHjEwU983WkbtBwBMW5zMRSTx_t4RsPGyX9ed6FDv7XstOHXCGRxpDaOCQbcY02Qi1L1lb3XJXgqKd7hKJyM5SOLFk1XneLsW2MzXPTAZkztISlH_Tj75mDMf1eHnpvkVHd5YglDU6fCs8gV3f3L7gz7Iptl1B4tdddI1Hgg39P0oooTTwzg', name: 'splash_screen_v2.png' },
  { url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2IyOTg5Mjk0ODM4YjQyYjBiNGI1YzVkZmIzOWZkYzVmEgsSBxC1sq_F-wEYAZIBIwoKcHJvamVjdF9pZBIVQhM1MTkzMjA0MTMxNDMyODY5NTUx&filename=&opi=89354086', name: 'splash_screen_v2.html' }
];

async function run() {
  for (const file of files) {
    const dest = path.join(screensDir, file.name);
    console.log(`Downloading ${file.name}...`);
    try {
      await download(file.url, dest);
      console.log(`Success: ${file.name}`);
    } catch (err) {
      console.error(`Failed to download ${file.name}:`, err.message);
    }
  }
}

run();
