    /* -------------------------------------------------------
       App data: year + subject → destination URL
       Sourced from ss_apps.xlsx
    ------------------------------------------------------- */
    const appData = [
      /* ---- Year 1 ---- */
      { year: "year 1", subject: "Accounting", url: "https://www.playlab.ai/project/cmekekfba0ab1kr0u69l9m7jf" },
      { year: "year 1", subject: "Additional Mathematics", url: "https://www.playlab.ai/project/cmd92w06l04rzh10uj4rc3pwv" },
      { year: "year 1", subject: "Agricultural Science", url: "https://www.playlab.ai/project/cmd932l2s055fh10uudu9v30i" },
      { year: "year 1", subject: "Agriculture", url: "https://www.playlab.ai/project/cmd93523905myji0ultzdspqb" },
      { year: "year 1", subject: "Applied Technology", url: "https://www.playlab.ai/project/cmd9384ox05zfji0u5hsjvka9" },
      { year: "year 1", subject: "Arabic", url: "https://www.playlab.ai/project/cmd93bnef05j7h10uo7d72ea6" },
      { year: "year 1", subject: "Art and Design Foundation", url: "https://www.playlab.ai/project/cmd93hdgx04v9k60urun1snzm" },
      { year: "year 1", subject: "Art and Design Studio", url: "https://www.playlab.ai/project/cmd93pozj058tk60u1vi7j5n8" },
      { year: "year 1", subject: "Aviation and Aerospace", url: "https://www.playlab.ai/project/cmdw89v1e0jc6mg0u8em0clf1" },
      { year: "year 1", subject: "Biology", url: "https://www.playlab.ai/project/cmd93v07f06h5ji0uae4zk9lj" },
      { year: "year 1", subject: "Biomedical Science", url: "https://www.playlab.ai/project/cmd93x7ru054oju0uilff0262" },
      { year: "year 1", subject: "Business Management", url: "https://www.playlab.ai/project/cmekep06f0besnb0uuqf606q5" },
      { year: "year 1", subject: "Chemistry", url: "https://www.playlab.ai/project/cmd940t7h06ujji0ubvswrck1" },
      { year: "year 1", subject: "Christian Religious Studies (CRS)", url: "https://www.playlab.ai/project/cmdw9ntmi2h2and0ug3r5stay" },
      { year: "year 1", subject: "Clothing & Textiles", url: "https://www.playlab.ai/project/cmdw978jx0k83mg0uij7zjef3" },
      { year: "year 1", subject: "Computing", url: "https://www.playlab.ai/project/cmd9462xe05urjq0u38blwlcq" },
      { year: "year 1", subject: "Design and Communication Technology", url: "https://www.playlab.ai/project/cmd94caqa07a5ji0uyg6tvivz" },
      { year: "year 1", subject: "Economics", url: "https://www.playlab.ai/project/cmd94ee7j05skgn0uk2rvfvyg" },
      { year: "year 1", subject: "Engineering", url: "https://www.playlab.ai/project/cmd94j45c06apjq0u9x0s5vq4" },
      { year: "year 1", subject: "English Language", url: "https://www.playlab.ai/project/cmdxx258702r9os0ukf1zoqke" },
      { year: "year 1", subject: "Food and Nutrition", url: "https://www.playlab.ai/project/cmdw9c1rr2i6jm60utaylrnnc" },
      { year: "year 1", subject: "French", url: "https://www.playlab.ai/project/cmdw8k4gv0jowmg0u81kxyyub" },
      { year: "year 1", subject: "General Science", url: "https://www.playlab.ai/project/cmd94ugn006q9jq0uu4ntg6y1" },
      { year: "year 1", subject: "Geography", url: "https://www.playlab.ai/project/cmdw907a32iheo50ujv3ecgl9" },
      { year: "year 1", subject: "Ghanaian Language (Akuapem)", url: "https://www.playlab.ai/project/cmdxp42ec2za5nn0up00eu89e" },
      { year: "year 1", subject: "Ghanaian Language (Asante Twi)", url: "https://www.playlab.ai/project/cmdxpx04a2zr2nn0uzjoju8b6" },
      { year: "year 1", subject: "Ghanaian Language (Dabgani)", url: "https://www.playlab.ai/project/cmdxozu0o321ao70uk8p7aat5" },
      { year: "year 1", subject: "Ghanaian Language (Dagaare)", url: "https://www.playlab.ai/project/cmdxs8h0p00kymz0urf88mkvn" },
      { year: "year 1", subject: "Ghanaian Language (Dangme)", url: "https://www.playlab.ai/project/cmdxsfra80354mw0uywbjuw9b" },
      { year: "year 1", subject: "Ghanaian Language (Ewe)", url: "https://www.playlab.ai/project/cmdxscejv00ifp50vfqkxh13b" },
      { year: "year 1", subject: "Ghanaian Language (Ga)", url: "https://www.playlab.ai/project/cmdxsmmlr00o5os0uf6qv6fl3" },
      { year: "year 1", subject: "Ghanaian Language (Gonja)", url: "https://www.playlab.ai/project/cmdxsp86l0128p50vlx6e8srg" },
      { year: "year 1", subject: "Ghanaian Language (Gurene)", url: "https://www.playlab.ai/project/cmdxss2do0106lt0u100art46" },
      { year: "year 1", subject: "Ghanaian Language (Kasem)", url: "https://www.playlab.ai/project/cmdxsv6sk01czlt0u9f5ze8wl" },
      { year: "year 1", subject: "Ghanaian Language (Mfantse)", url: "https://www.playlab.ai/project/cmdxww6f103azlt0ukrgiardh" },
      { year: "year 1", subject: "Ghanaian Language (Nzema)", url: "https://www.playlab.ai/project/cmdxwyptj03d7mz0ucgjrae3s" },
      { year: "year 1", subject: "Government", url: "https://www.playlab.ai/project/cmd94ypa5065ogy0uidiugvn2" },
      { year: "year 1", subject: "History", url: "https://www.playlab.ai/project/cmd950t2e05e4ix0u7vezzc72" },
      { year: "year 1", subject: "Information and Communication Technology (ICT)", url: "https://www.playlab.ai/project/cmd952nfd05sdju0uns2559uz" },
      { year: "year 1", subject: "Intervention (English and Maths)", url: "https://www.playlab.ai/project/cmfocc5ql0hasm40uqjmty9d9" },
      { year: "year 1", subject: "Islamic Religious Studies", url: "https://www.playlab.ai/project/cmdw9yhyd2jldno0viwed8qjo" },
      { year: "year 1", subject: "Literature in English", url: "https://www.playlab.ai/project/cmd954psk065tju0uwu65jc6i" },
      { year: "year 1", subject: "Management in Living", url: "https://www.playlab.ai/project/cmekev1070atdll0udetpyfqp" },
      { year: "year 1", subject: "Mathematics (Core)", url: "https://www.playlab.ai/project/cmd959ml706q6k60u7e66i89u" },
      { year: "year 1", subject: "Music", url: "https://www.playlab.ai/project/cmd95bopy05rles0ukg4jo2p5" },
      { year: "year 1", subject: "Performing Arts", url: "https://www.playlab.ai/project/cmd95ij56065nes0uv3shu976" },
      { year: "year 1", subject: "Physical Education and Health (Core)", url: "https://www.playlab.ai/project/cmd95elao07kmjq0u7tgx043y" },
      { year: "year 1", subject: "Physical Education and Health (Elective)", url: "https://www.playlab.ai/project/cmd95gm2j06kqju0u8bipvxs5" },
      { year: "year 1", subject: "Physics", url: "https://www.playlab.ai/project/cmd95kequ08evji0udoma8669" },
      { year: "year 1", subject: "Religious and Moral Education (RME)", url: "https://www.playlab.ai/project/cmd95mhu107zojq0uuzuj21xi" },
      { year: "year 1", subject: "Robotics", url: "https://www.playlab.ai/project/cmd95q0a305ytix0uc5fa4dmb" },
      { year: "year 1", subject: "Social Studies", url: "https://www.playlab.ai/project/cmd95sy3u06qzgn0uww395d6c" },
      { year: "year 1", subject: "Spanish", url: "https://www.playlab.ai/project/cmd95y5j80666i30uzwqno84z" },

      /* ---- Year 2 ---- */
      { year: "year 2", subject: "Accounting", url: "https://www.playlab.ai/project/cmeojcma2036fgk0u4pscv17f" },
      { year: "year 2", subject: "Additional Mathematics", url: "https://www.playlab.ai/project/cme6fmsbj0fbtnk0uz002inv9" },
      { year: "year 2", subject: "Agricultural Science / Agriculture", url: "https://www.playlab.ai/project/cme6ekrbj0fjxm30uhacwpg5z" },
      { year: "year 2", subject: "Agriculture", url: "https://www.playlab.ai/project/cme6eo5we0fwvm30upgptn669" },
      { year: "year 2", subject: "Applied Technology (Automotive & Metal)", url: "https://www.playlab.ai/project/cme6fpwwh09wik90u10hknruu" },
      { year: "year 2", subject: "Arabic", url: "https://www.playlab.ai/project/cmcy21epv0081fo0uosedqium" },
      { year: "year 2", subject: "Art and Design Foundation", url: "https://www.playlab.ai/project/cme6fztla0984no0uus6zmjmb" },
      { year: "year 2", subject: "Art and Design Studio", url: "https://www.playlab.ai/project/cme6g1wav0fsenk0u51x1fd4i" },
      { year: "year 2", subject: "Aviation and Aerospace", url: "https://www.playlab.ai/project/cme6fh5m80cz0m90u6x57eaov" },
      { year: "year 2", subject: "Biology", url: "https://www.playlab.ai/project/cme6fjssk0bbom50u3bk6xwpt" },
      { year: "year 2", subject: "Biomedical Science", url: "https://www.playlab.ai/project/cme6g4b0o09l0no0ukyjuka73" },
      { year: "year 2", subject: "Business Management", url: "https://www.playlab.ai/project/cmd97ngc20acujq0usfl5z5v1" },
      { year: "year 2", subject: "Chemistry", url: "https://www.playlab.ai/project/cme6g5xey0aakk90u6r8olibz" },
      { year: "year 2", subject: "Christian Religious Studies (CRS)", url: "https://www.playlab.ai/project/cmesm1nji032sgs0vkcasizmi" },
      { year: "year 2", subject: "Clothing & Textiles", url: "https://www.playlab.ai/project/cme6h94e50apwjd0ucc7wjk10" },
      { year: "year 2", subject: "Computing", url: "https://www.playlab.ai/project/cme6g8b040bs7m50u2fe3el2q" },
      { year: "year 2", subject: "Design and Communication Technology", url: "https://www.playlab.ai/project/cme6gaio409uyjd0uh3we9cz3" },
      { year: "year 2", subject: "Economics", url: "https://www.playlab.ai/project/cme6gikat0cg8m50ubv2or1xz" },
      { year: "year 2", subject: "Engineering", url: "https://www.playlab.ai/project/cme6gk7au0gjtm30ulo63hvmp" },
      { year: "year 2", subject: "English Language", url: "https://www.playlab.ai/project/cme6glvhl0gvgm30uccc5uu7j" },
      { year: "year 2", subject: "Food and Nutrition", url: "https://www.playlab.ai/project/cme6havtb09ypnl0u463nznvq" },
      { year: "year 2", subject: "French", url: "https://www.playlab.ai/project/cme6goppi09e6o60ut0ai02zb" },
      { year: "year 2", subject: "General Science", url: "https://www.playlab.ai/project/cme6graz50dwzm90ukyuuno5x" },
      { year: "year 2", subject: "Geography", url: "https://www.playlab.ai/project/cmdw6fr442g3fnd0u9fffjfso" },
      { year: "year 2", subject: "Ghanaian Language (Akuapem)", url: "https://www.playlab.ai/project/cme6gt76x0h8rm30uglx7i0zd" },
      { year: "year 2", subject: "Ghanaian Language (Asante Twi)", url: "https://www.playlab.ai/project/cme6gv49209kvnl0uyv3ie7rx" },
      { year: "year 2", subject: "Ghanaian Language (Dabgani)", url: "https://www.playlab.ai/project/cmddm3kil0otqjn0uutsrqatt" },
      { year: "year 2", subject: "Ghanaian Language (Dagare)", url: "https://www.playlab.ai/project/cme6gwoma0cvgm50una2eh6lt" },
      { year: "year 2", subject: "Ghanaian Language (Dangme)", url: "https://www.playlab.ai/project/cme6gytpp0aaxjd0urafgnpab" },
      { year: "year 2", subject: "Ghanaian Language (Ewe)", url: "https://www.playlab.ai/project/cme6h10090eakm90usb1xoa41" },
      { year: "year 2", subject: "Ghanaian Language (Ga)", url: "https://www.playlab.ai/project/cmdw6pxdl2rr9ms0ueqelj7bg" },
      { year: "year 2", subject: "Ghanaian Language (Gonja)", url: "https://www.playlab.ai/project/cme6h2p2n0hn6m30um1qk4of9" },
      { year: "year 2", subject: "Ghanaian Language (Gurene)", url: "https://www.playlab.ai/project/cme6h4rg60bfnmv0utg5vi2zt" },
      { year: "year 2", subject: "Ghanaian Language (Kasem)", url: "https://www.playlab.ai/project/cmdw6upio0itdmg0uqh1ef77e" },
      { year: "year 2", subject: "Ghanaian Language (Mfantse)", url: "https://www.playlab.ai/project/cmddltptf0qqfj70ue5jgr0cp" },
      { year: "year 2", subject: "Ghanaian Language (Nzema)", url: "https://curriculumresources.edu.gh/trs_year2_ghanaian-language_nzema/" },
      { year: "year 2", subject: "Government", url: "https://www.playlab.ai/project/cme6h714p0ge7nk0uw48xnont" },
      { year: "year 2", subject: "History", url: "https://www.playlab.ai/project/cmdxjohhq2uwtno0vln690jg1" },
      { year: "year 2", subject: "Information and Communication Technology (ICT)", url: "https://www.playlab.ai/project/cmekgp6rq0bjkp20u76nao8s4" },
      { year: "year 2", subject: "Intervention (English and Maths)", url: "https://www.playlab.ai/project/cmfocc5ql0hasm40uqjmty9d9" },
      { year: "year 2", subject: "Islamic Religious Studies", url: "https://www.playlab.ai/project/cmeslwo8n033gki0uztwpzktw" },
      { year: "year 2", subject: "Literature in English", url: "https://www.playlab.ai/project/cmekgtiug0b55l50uflwfsy0c" },
      { year: "year 2", subject: "Management in Living", url: "https://www.playlab.ai/project/cme6hcu7o0i1rm30udu4jxxlt" },
      { year: "year 2", subject: "Mathematics (Core)", url: "https://www.playlab.ai/project/cmekh06gb0c0ekr0u8dflebla" },
      { year: "year 2", subject: "Performing Arts", url: "https://www.playlab.ai/project/cmekh7n4u0cmxmv0u1djjqig9" },
      { year: "year 2", subject: "Physical Education and Health (Core)", url: "https://www.playlab.ai/project/cme6gexy30c49m50uxxvx0iu8" },
      { year: "year 2", subject: "Physical Education and Health (Elective)", url: "https://www.playlab.ai/project/cmekh5a6a0blzl50uyxvqdz8j" },
      { year: "year 2", subject: "Physics", url: "https://www.playlab.ai/project/cmekh9xfg0bspmd0ujw1h9gqb" },
      { year: "year 2", subject: "Religious and Moral Education (RME)", url: "https://www.playlab.ai/project/cmekhch900chmkr0u9rlcv2yl" },
      { year: "year 2", subject: "Robotics", url: "https://www.playlab.ai/project/cmekhfdwl0c68ll0uhtf0d6pn" },
      { year: "year 2", subject: "Social Studies", url: "https://www.playlab.ai/project/cmekhi7l30cbsp20ulf2a5p5w" },
      { year: "year 2", subject: "Spanish", url: "https://www.playlab.ai/project/cmekhn11r0bvxm80us6jdjhlr" },

      /* ---- Year 3 ---- */
      { year: "year 3", subject: "Additional Mathematics", url: "https://www.playlab.ai/project/cmluhc0jr0pxxla0uir19mqzs" },
      { year: "year 3", subject: "Agricultural Science", url: "https://www.playlab.ai/project/cmluid6zh0qyamb0usp9ht12n" },
      { year: "year 3", subject: "Agriculture", url: "https://www.playlab.ai/project/cmluigx4y0sl1la0u7epd4jad" },
      { year: "year 3", subject: "Automotive & Metal Technology", url: "https://www.playlab.ai/project/cmluim4n60rhnmb0uidu9v3m4" },
      { year: "year 3", subject: "Building Construction & Woodwork Technology", url: "https://www.playlab.ai/project/cmluijfvv0r9mmb0u9f2sf3rc" },
      { year: "year 3", subject: "Arabic", url: "https://www.playlab.ai/project/cmlv3eqr834r8j20uaotzujhn" },
      { year: "year 3", subject: "Art and Design Foundation", url: "https://www.playlab.ai/project/cmlv3hdam356jj20u03hw660o" },
      { year: "year 3", subject: "Aviation and Aerospace Engineering", url: "https://www.playlab.ai/project/cmlv3syjl3n6nla0uihbswg56" },
      { year: "year 3", subject: "Biology", url: "https://www.playlab.ai/project/cmn7hf07p18bgkb0vje8oovrs" },
      { year: "year 3", subject: "Biomedical Science", url: "https://www.playlab.ai/project/cmmx48tzc08k8ko0w73oqifc0" },
      { year: "year 3", subject: "Business Management", url: "https://www.playlab.ai/project/cmlv3uyj637i6j20u4andmksc" },
      { year: "year 3", subject: "Chemistry", url: "https://www.playlab.ai/project/cmlv3xgvx37yij20u8a0e3w30" },
      { year: "year 3", subject: "Christian Religious Studies", url: "https://www.playlab.ai/project/cmn7hkdmq17sykg0wfleydo5u" },
      { year: "year 3", subject: "Clothing and Textiles", url: "https://www.playlab.ai/project/cmlv3zkcr24ephg0utpggftt9" },
      { year: "year 3", subject: "Computing", url: "https://www.playlab.ai/project/cmlv42qwc3p28la0uvreo92pd" },
      { year: "year 3", subject: "Design and Communication Technology", url: "https://www.playlab.ai/project/cmlv44nih396wj20u3fis2i63" },
      { year: "year 3", subject: "Economics", url: "https://www.playlab.ai/project/cmnbk2cgl10jhko0wn7fea08j" },
      { year: "year 3", subject: "Engineering", url: "https://www.playlab.ai/project/cmlv48fru25y7hg0urgcyyk1g" },
      { year: "year 3", subject: "English Language", url: "https://www.playlab.ai/project/cmlv4aeps3aj7j20u2dxr0slc" },
      { year: "year 3", subject: "Food and Nutrition", url: "https://www.playlab.ai/project/cmlv4ci5e26o5hg0umpfk0ot5" },
      { year: "year 3", subject: "French", url: "https://www.playlab.ai/project/cmlv4eb5i3rb7la0up25elgl0" },
      { year: "year 3", subject: "General Science", url: "https://www.playlab.ai/project/cmlv4gpmx3bepj20us8wnl5q7" },
      { year: "year 3", subject: "Geography", url: "https://www.playlab.ai/project/cmngh2zks1f57fa0w7ol2oled" },
      { year: "year 3", subject: "Ghanaian Language", url: "https://www.playlab.ai/project/cmlv4iua23boxj20uzmdhb3oi" },
      { year: "year 3", subject: "Government", url: "https://www.playlab.ai/project/cmlv4lkdy2843hg0u2w6lvv9m" },
      { year: "year 3", subject: "History", url: "https://www.playlab.ai/project/cmlv4oti428h6hg0uqurrwtob" },
      { year: "year 3", subject: "ICT", url: "https://www.playlab.ai/project/cmnd6o2tk1du1jb0wtdeg3324" },
      { year: "year 3", subject: "Islamic Religious Studies", url: "https://www.playlab.ai/project/cmnbko4nl11agko0wpqkgp41z" },
      { year: "year 3", subject: "Literature in English", url: "https://www.playlab.ai/project/cmlv4r40x3cw3j20u22yh93mz" },
      { year: "year 3", subject: "Management in Living", url: "https://www.playlab.ai/project/cmlv4tgwy3d99j20u6a42dyn8" },
      { year: "year 3", subject: "Manufacturing Engineering", url: "https://www.playlab.ai/project/cmlv4vv1h3tyrla0u5y4co7th" },
      { year: "year 3", subject: "Mathematics", url: "https://www.playlab.ai/project/cmk7omrgz2vhtgn0uv7dg4q0f" },
      { year: "year 3", subject: "Music", url: "https://www.playlab.ai/project/cmlv50e6d3efgj20uxs0oju0z" },
      { year: "year 3", subject: "PEH Core", url: "https://www.playlab.ai/project/cmlv52c9n3v6lla0us4gf9vjc" },
      { year: "year 3", subject: "PEH Elective", url: "https://www.playlab.ai/project/cmnbkbyhb10wyko0w2fz0f3i2" },
      { year: "year 3", subject: "Performing Arts", url: "https://www.playlab.ai/project/cmlv54pkx3f1sj20uchmz8zha" },
      { year: "year 3", subject: "Physics", url: "https://www.playlab.ai/project/cmnbk5pwp10pjko0wpzkicnoo" },
      { year: "year 3", subject: "Religious and Moral Education", url: "https://www.playlab.ai/project/cmlv57hp03w2wla0uhc0eqtz9" },
      { year: "year 3", subject: "Robotics", url: "https://www.playlab.ai/project/cmnbki6pg38agnl0wn7unsoq9" },
      { year: "year 3", subject: "Social Studies", url: "https://www.playlab.ai/project/cmlv58w5x2bgphg0umrutrfdd" },
    ];

    /* -------------------------------------------------------
       Populate the subject dropdown with unique subject names
       (sorted alphabetically, no duplicates)
    ------------------------------------------------------- */
    const subjectSelect = document.getElementById('subject-select');
    const uniqueSubjects = [...new Set(appData.map(d => d.subject))].sort();

    uniqueSubjects.forEach(subj => {
      const opt = document.createElement('option');
      opt.value = subj;
      opt.textContent = subj;
      subjectSelect.appendChild(opt);
    });

    /* -------------------------------------------------------
       Go button click handler:
       1. Read year input (trim + lowercase for comparison)
       2. Read selected subject
       3. Look up matching entry in appData
       4. Open the URL in a new tab, or show an error message
    ------------------------------------------------------- */
    document.getElementById('go-btn').addEventListener('click', function () {
      const yearRaw = document.getElementById('year-input').value.trim();
      const subjectRaw = subjectSelect.value;
      const msgEl = document.getElementById('finder-msg');

      /* Basic validation */
      if (!yearRaw) {
        msgEl.textContent = '⚠ Please enter a year (e.g. Year 1 or Year 2).';
        return;
      }
      if (!subjectRaw) {
        msgEl.textContent = '⚠ Please select a subject from the dropdown.';
        return;
      }

      /* Case-insensitive year match */
      const yearKey = yearRaw.toLowerCase().replace(/\s+/g, ' ');

      /* Find match in data array */
      const match = appData.find(
        d => d.year === yearKey && d.subject === subjectRaw
      );

      if (match) {
        msgEl.textContent = '';
        /* Open destination in a new browser tab */
        window.open(match.url, '_blank', 'noopener,noreferrer');
      } else {
        msgEl.textContent = `⚠ No app found for "${yearRaw}" + "${subjectRaw}". Check your entries.`;
      }
    });

    /* -------------------------------------------------------
       Auto-fill footer copyright year dynamically
    ------------------------------------------------------- */
    document.getElementById('footer-year').textContent = new Date().getFullYear();
    /*----------------------------------------------------------
      JS for the selection of year
      -------------------------------------------------------*/
    document.addEventListener("DOMContentLoaded", function () {
      const yearSelect = document.getElementById("year-input");

      yearSelect.addEventListener("change", function () {
        const selected = this.value;
        console.log("Selected year:", selected);
        // Add any logic that should run when the user picks a year
      });
    });

