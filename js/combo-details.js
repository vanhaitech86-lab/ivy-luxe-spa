// Nội dung "Chi tiết liệu trình" (cập nhật theo file Word mới nhất) + Lightbox Không gian 3 tầng & Bộ sưu tập ảnh thực tế IVY LUXE SPA.
// Có bản tiếng Việt (vi) và tiếng Anh (en); các ngôn ngữ khác hiển thị bản tiếng Anh (hoặc fallback từ spaMenuData).
(function (root) {
  const fmt = (n, lang) => (lang === 'vi' ? Number(n).toLocaleString('vi-VN') + ' VNĐ' : Number(n).toLocaleString('en-US') + ' VND');
  const dur = (m, lang) => (lang === 'vi' ? m + ' phút' : m + ' minutes');
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const getLang = () => (document.documentElement.lang || localStorage.getItem('ivy_lang') || 'en').slice(0, 2);

  const SERVICES = {};

  // ===== 4 gói IVY SPECIAL COMBO =====
  SERVICES['combo-1'] = {
    vi: {
      title: 'IVY SPECIAL – COMBO 1: Chăm sóc toàn diện',
      sub: 'Thư giãn cơ thể, nâng niu mái tóc và làm mới làn da trong 90 phút',
      intro: [
        'Dành cho bản thân một khoảng nghỉ với gói chăm sóc kết hợp massage cơ thể, gội đầu dưỡng sinh và chăm sóc da mặt tại IVY LUXE SPA. Liệu trình đưa bạn từ cảm giác thả lỏng cơ thể đến sự sạch thoáng của mái tóc và mềm mại của làn da — một lựa chọn trọn vẹn sau những ngày bận rộn hoặc hành trình dài.',
        'Trải nghiệm bắt đầu với massage cơ thể theo phương pháp bạn yêu thích, tiếp nối bằng gội đầu dưỡng sinh nhẹ nhàng và khép lại với chăm sóc da mặt kết hợp vệ sinh tai.'
      ],
      stepsTitle: 'Liệu trình bao gồm:',
      steps: [
        ['Massage cơ thể – 30 phút', 'Lựa chọn massage tinh dầu (Aroma), massage Thái, massage chuyên sâu (Deep Tissue) hoặc massage đá nóng.'],
        ['Gội đầu dưỡng sinh – 30 phút', 'Làm sạch tóc và da đầu, kết hợp massage thư giãn.'],
        ['Chăm sóc da mặt và vệ sinh tai – 30 phút', 'Làm sạch, tẩy tế bào chết, massage, đắp mặt nạ và dưỡng ẩm cho da; kết hợp vệ sinh tai.'],
        ['Tặng kèm', 'Ngâm chân thảo dược miễn phí.']
      ],
      meta: ['Thời lượng: 90 phút, chưa bao gồm thời gian ngâm chân tặng kèm.'],
      price: 'Giá trọn gói: 800.000 VNĐ',
      closing: 'Đặt lịch cùng IVY LUXE SPA để dành cho mình những phút giây chăm sóc và nghỉ ngơi trọn vẹn.'
    },
    en: {
      title: 'IVY SPECIAL – COMBO 1: Complete Care',
      sub: 'Relax your body, pamper your hair and refresh your skin in 90 minutes',
      intro: [
        'Give yourself a restorative break combining body massage, nourishing head spa and facial care at IVY LUXE SPA. This treatment takes you from full-body relaxation to a fresh scalp and soft, radiant skin — a complete choice after busy days or long travels.',
        'The experience begins with your preferred body massage style, continues with a gentle nourishing hair wash, and concludes with facial care and ear cleaning.'
      ],
      stepsTitle: 'The treatment includes:',
      steps: [
        ['Body massage – 30 minutes', 'Choose Aroma, Thai, Deep Tissue, or Hot Stone massage.'],
        ['Nourishing head spa – 30 minutes', 'Cleanses hair and scalp, paired with a relaxing massage.'],
        ['Facial care & ear cleaning – 30 minutes', 'Cleansing, exfoliation, facial massage, mask and moisturising, plus ear cleaning.'],
        ['Complimentary', 'Free herbal foot soak.']
      ],
      meta: ['Duration: 90 minutes, excluding complimentary herbal foot soak time.'],
      price: 'Package price: 800,000 VND',
      closing: 'Book with IVY LUXE SPA to treat yourself to a complete rest and rejuvenation session.'
    }
  };

  SERVICES['combo-2'] = {
    vi: {
      title: 'IVY SPECIAL – COMBO 2: Chăm sóc đôi chân',
      sub: 'Nâng niu đôi chân, tiếp nối hành trình nhẹ nhàng',
      intro: [
        'Sau một ngày dạo bước trên những con phố Hà Nội, hãy để đôi chân được nghỉ ngơi với IVY SPECIAL – COMBO 2. Kết hợp massage chân bấm huyệt, tẩy tế bào chết và ủ mặt nạ dưỡng ẩm, liệu trình mang đến cảm giác dễ chịu cùng làn da chân mềm mại hơn.',
        'Bắt đầu bằng ngâm chân thảo dược trong nước ấm, bạn sẽ dần thả lỏng trước khi tận hưởng massage chân. Bước tẩy tế bào chết tiếp theo giúp làm mịn bề mặt da, trong khi mặt nạ dưỡng ẩm hoàn thiện trải nghiệm bằng cảm giác mềm mại, êm dịu.'
      ],
      stepsTitle: 'Liệu trình bao gồm:',
      steps: [
        ['Ngâm chân thảo dược', 'Tặng kèm miễn phí.'],
        ['Massage chân bấm huyệt – 30 phút', 'Chăm sóc bàn chân và bắp chân với lực massage phù hợp.'],
        ['Tẩy tế bào chết chân – 30 phút', 'Nhẹ nhàng làm sạch lớp tế bào chết, chú trọng những vùng da khô ráp.'],
        ['Ủ mặt nạ dưỡng ẩm chân – 10 phút', 'Bổ sung độ ẩm, giúp da chân mềm mại hơn.']
      ],
      meta: ['Thời lượng: 70 phút, chưa bao gồm thời gian ngâm chân tặng kèm.'],
      price: 'Giá trọn gói: 450.000 VNĐ',
      closing: 'Một khoảng nghỉ dành cho đôi chân, để bạn thoải mái tiếp tục khám phá và tận hưởng hành trình.'
    },
    en: {
      title: 'IVY SPECIAL – COMBO 2: Foot Care',
      sub: 'Pamper your feet and continue your journey with ease',
      intro: [
        'After a day walking through the streets of Hanoi, let your feet unwind with IVY SPECIAL – COMBO 2. Combining acupressure foot massage, foot scrub exfoliation and a moisturising foot mask, this ritual brings soothing relief and softer skin.',
        'Starting with a warm herbal foot soak, you will relax before enjoying a foot massage. Gentle exfoliation smooths rough areas, and a nourishing mask finishes the experience with lasting softness.'
      ],
      stepsTitle: 'The treatment includes:',
      steps: [
        ['Herbal foot soak', 'Complimentary.'],
        ['Acupressure foot massage – 30 minutes', 'Care for the feet and calves with pressure adjusted to your comfort.'],
        ['Foot scrub exfoliation – 30 minutes', 'Gently removes dead skin, focusing on dry and rough areas.'],
        ['Moisturising foot mask – 10 minutes', 'Restores hydration for noticeably softer feet.']
      ],
      meta: ['Duration: 70 minutes, excluding complimentary herbal foot soak time.'],
      price: 'Package price: 450,000 VND',
      closing: 'A well-deserved break for your feet so you can comfortably keep exploring Hanoi.'
    }
  };

  SERVICES['combo-3'] = {
    vi: {
      title: 'IVY SPECIAL – COMBO 3: Massage, tẩy tế bào chết và chăm sóc da mặt',
      sub: 'Thả lỏng cơ thể, chăm chút làn da',
      intro: [
        'Tận hưởng 120 phút chăm sóc với sự kết hợp giữa massage toàn thân, tẩy tế bào chết cơ thể và chăm sóc da mặt tại IVY LUXE SPA. Gói dịch vụ dành cho những ai muốn vừa nghỉ ngơi, vừa nâng niu làn da trong cùng một trải nghiệm.',
        'Massage giúp cơ thể thả lỏng, trong khi bước tẩy tế bào chết nhẹ nhàng làm sạch bề mặt da. Liệu trình được hoàn thiện bằng chăm sóc da mặt và vệ sinh tai, mang lại cảm giác tươi mới, chỉn chu.'
      ],
      stepsTitle: 'Liệu trình bao gồm:',
      steps: [
        ['Massage toàn thân – 45 phút', 'Thư giãn các vùng cơ với lực massage được điều chỉnh theo cảm nhận của bạn.'],
        ['Tẩy tế bào chết cơ thể – 30 phút', 'Làm sạch lớp tế bào chết, giúp bề mặt da mềm và mịn hơn.'],
        ['Chăm sóc da mặt và vệ sinh tai – 45 phút', 'Làm sạch, tẩy tế bào chết phù hợp, massage, đắp mặt nạ và dưỡng ẩm; kết hợp vệ sinh tai.'],
        ['Tặng kèm', 'Ngâm chân thảo dược miễn phí.']
      ],
      meta: ['Thời lượng: 120 phút, chưa bao gồm thời gian ngâm chân tặng kèm.'],
      price: 'Giá trọn gói: 1.000.000 VNĐ',
      closing: 'Dành thời gian chăm sóc bản thân để trở lại với nhịp sống trong tâm thế thoải mái hơn.'
    },
    en: {
      title: 'IVY SPECIAL – COMBO 3: Massage, Body Scrub & Facial',
      sub: 'Release your body, nourish your skin',
      intro: [
        'Enjoy 120 minutes combining a full body massage, body scrub exfoliation and facial care at IVY LUXE SPA — crafted for guests who want deep relaxation and radiant skin in a single visit.',
        'The massage eases tension while body exfoliation leaves your skin smooth and clean. The session finishes with facial care and ear cleaning for a refreshed, polished feeling.'
      ],
      stepsTitle: 'The treatment includes:',
      steps: [
        ['Full body massage – 45 minutes', 'Relaxes tired muscles with pressure tailored to your preference.'],
        ['Body scrub exfoliation – 30 minutes', 'Removes dead skin cells for softer, smoother skin.'],
        ['Facial care & ear cleaning – 45 minutes', 'Cleansing, tailored exfoliation, facial massage, mask and moisturising, plus ear cleaning.'],
        ['Complimentary', 'Free herbal foot soak.']
      ],
      meta: ['Duration: 120 minutes, excluding complimentary herbal foot soak time.'],
      price: 'Package price: 1,000,000 VND',
      closing: 'Take time to care for yourself and return to your day feeling completely refreshed.'
    }
  };

  SERVICES['combo-4'] = {
    vi: {
      title: 'IVY SPECIAL – COMBO 4: Chăm sóc từ cơ thể đến mái tóc',
      sub: '150 phút dành riêng cho sự thư thái của bạn',
      intro: [
        'Tạm gác lịch trình bận rộn và tận hưởng gói chăm sóc kết hợp massage cơ thể, tẩy tế bào chết, gội đầu dưỡng sinh và chăm sóc da mặt tại IVY LUXE SPA. Từng bước được nối tiếp để mang đến trải nghiệm nghỉ ngơi liền mạch, chăm chút từ cơ thể đến mái tóc và làn da.',
        'Đây là lựa chọn dành cho những ai muốn dành nhiều thời gian hơn cho bản thân, hoặc tìm một khoảng nghỉ thư giãn trong chuyến đi Hà Nội.'
      ],
      stepsTitle: 'Liệu trình bao gồm:',
      steps: [
        ['Massage toàn thân – 30 phút', 'Giúp thả lỏng cơ thể và xoa dịu cảm giác căng mỏi.'],
        ['Tẩy tế bào chết cơ thể – 30 phút', 'Nhẹ nhàng làm sạch bề mặt da, giúp da mịn màng hơn.'],
        ['Gội đầu dưỡng sinh và vệ sinh tai – 45 phút', 'Làm sạch tóc, da đầu, kết hợp massage thư giãn và vệ sinh tai.'],
        ['Chăm sóc da mặt chuyên sâu – 45 phút', 'Làm sạch, tẩy tế bào chết phù hợp, massage, đắp mặt nạ và bổ sung dưỡng chất theo nhu cầu làn da.'],
        ['Tặng kèm', 'Ngâm chân thảo dược miễn phí.']
      ],
      meta: ['Thời lượng: 150 phút, chưa bao gồm thời gian ngâm chân tặng kèm.'],
      price: 'Giá trọn gói: 1.400.000 VNĐ',
      closing: 'Để IVY LUXE SPA cùng bạn tạo nên một khoảng nghỉ đáng nhớ giữa lòng Phố Cổ.'
    },
    en: {
      title: 'IVY SPECIAL – COMBO 4: Full Body, Hair & Skin Care',
      sub: '150 minutes devoted purely to your serenity',
      intro: [
        'Set aside your busy schedule and indulge in a seamless 150-minute journey combining body massage, body scrub, nourishing head spa and intensive facial care at IVY LUXE SPA — head-to-toe pampering in one visit.',
        'Ideal for anyone seeking a longer, unhurried wellness retreat during their stay in Hanoi.'
      ],
      stepsTitle: 'The treatment includes:',
      steps: [
        ['Full body massage – 30 minutes', 'Relaxes the body and relieves muscle stiffness.'],
        ['Body scrub exfoliation – 30 minutes', 'Gently cleanses and smooths the skin surface.'],
        ['Nourishing head spa & ear cleaning – 45 minutes', 'Hair and scalp cleansing with relaxing massage and ear cleaning.'],
        ['Intensive facial care – 45 minutes', 'Cleansing, tailored exfoliation, massage, mask and nourishing care for your skin type.'],
        ['Complimentary', 'Free herbal foot soak.']
      ],
      meta: ['Duration: 150 minutes, excluding complimentary herbal foot soak time.'],
      price: 'Package price: 1,400,000 VND',
      closing: 'Let IVY LUXE SPA create a memorable wellness pause in the heart of Hanoi Old Quarter.'
    }
  };

  // ===== Helper cho các liệu trình có bảng thời lượng - giá =====
  const timed = (viTitle, enTitle, viIntro, enIntro, viCare, enCare, rows, opts) => {
    opts = opts || {};
    const mk = (lang, title, intro, care) => ({
      title: title,
      intro: [intro],
      care: care,
      table: {
        head: lang === 'vi' ? [opts.totalLabelVi || 'Thời lượng', 'Giá'] : [opts.totalLabelEn || 'Duration', 'Price'],
        rows: rows.map((r) => [dur(r[0], lang), fmt(r[1], lang)])
      },
      notes: lang === 'vi' ? (opts.notesVi || []) : (opts.notesEn || [])
    });
    return { vi: mk('vi', viTitle, viIntro, viCare), en: mk('en', enTitle, enIntro, enCare) };
  };
  const NOTE_BOOK_VI = 'Đặt lịch trước để được xác nhận khung giờ phù hợp với hành trình của bạn.';
  const NOTE_BOOK_EN = 'Book ahead to confirm a time slot that suits your itinerary.';

  // ===== 1. Massage cơ thể — Body Massage =====
  SERVICES['mass-ivy-special'] = timed(
    'Massage đặc trưng Ivy — Ivy Special Body Massage', 'Ivy Special Body Massage',
    'Dành một khoảng nghỉ để thả lỏng cơ thể với liệu trình massage đặc trưng của IVY LUXE SPA. Các động tác xoa, vuốt và day ấn nhẹ nhàng được điều chỉnh theo cảm nhận của bạn, mang lại sự dễ chịu sau một ngày làm việc hoặc khám phá Hà Nội.',
    'Unwind with IVY LUXE SPA\'s signature body massage. Gentle gliding, stroking and kneading movements are adjusted to your comfort, bringing deep relief after a busy day or exploring Hanoi.',
    'Với lực massage nhẹ nhàng; massage các vùng lưng, vai, tay và chân; chú trọng vùng căng mỏi theo yêu cầu kết hợp với đá ấm trên lưng cho bạn 1 cảm giác thư thái, dễ chịu; kết thúc bằng các động tác thư giãn nhẹ nhàng.',
    'Light pressure massage covering the back, shoulders, arms and legs; focuses on tense areas on request combined with warm stones on the back for deep comfort; finishes with gentle relaxing strokes.',
    [[60, 470000], [75, 580000], [90, 680000], [120, 900000]],
    { notesVi: ['Đây là dịch vụ massage cơ thể riêng, khác với các gói IVY SPECIAL COMBO.'], notesEn: ['This is a standalone body massage service, separate from the IVY SPECIAL COMBO packages.'] }
  );

  SERVICES['mass-vietnam'] = timed(
    'Massage Việt Nam — Vietnamese Body Massage', 'Vietnamese Body Massage',
    'Trải nghiệm massage kết hợp xoa bóp, day và ấn tại các vùng cơ thể, giúp bạn nghỉ ngơi và xoa dịu cảm giác căng mỏi. Lực massage vừa phải điều chỉnh để phù hợp với nhu cầu và sự thoải mái của từng khách.',
    'Experience traditional Vietnamese massage combining kneading, rubbing and acupressure to rest your body and relieve muscle fatigue. Medium pressure is tailored to each guest\'s comfort.',
    'Với lực massage vừa phải, Massage lưng, vai, tay và chân; kết hợp day ấn tại những vùng cần chú trọng; thả lỏng cơ thể khi kết thúc.',
    'Medium-pressure massage of the back, shoulders, arms and legs; targeted acupressure on areas needing attention; finishes with gentle full-body relaxation.',
    [[60, 550000], [75, 650000], [90, 800000], [120, 980000]]
  );

  SERVICES['mass-aroma'] = timed(
    'Massage tinh dầu — Aroma Massage', 'Aroma Massage',
    'Tận hưởng những động tác massage mềm mại kết hợp dầu massage có hương thơm dễ chịu. Liệu trình phù hợp khi bạn muốn thư giãn nhẹ nhàng, thả lỏng cơ thể và dành thời gian nghỉ ngơi cho bản thân.',
    'Enjoy soft, flowing massage movements paired with pleasant aromatic oil. Ideal when you want gentle relaxation and quiet time to unwind.',
    'Thoa dầu massage; xoa vuốt và day cơ tại lưng, vai, tay và chân; Lực massage nhẹ nhàng điều chỉnh lực theo yêu cầu; hoàn thiện bằng các động tác thư giãn.',
    'Application of aromatic massage oil; gentle gliding and kneading across the back, shoulders, arms and legs with light pressure adjusted on request; completed with soothing strokes.',
    [[60, 480000], [75, 600000], [90, 700000], [120, 850000]]
  );

  SERVICES['mass-thai-brochure'] = timed(
    'Massage Thái — Thai Massage', 'Thai Massage',
    'Massage Thái kết hợp day ấn và kéo giãn có kiểm soát, mang đến trải nghiệm thư giãn dành cho người yêu thích các động tác tác động rõ vào cơ thể. Bạn có thể lựa chọn massage có dầu hoặc không dầu.',
    'Thai massage blends firm pressing with controlled assisted stretching for guests who enjoy a deeper, active treatment. Available with oil or without oil.',
    'Lực massage mạnh và điều chỉnh theo yêu cầu; day ấn vùng chân, lưng và vai; kết hợp các động tác kéo giãn và bẻ các khớp trong phạm vi thoải mái; kết thúc bằng thả lỏng nhẹ nhàng.',
    'Firm pressure adjusted on request; rhythmic pressing on legs, back and shoulders combined with assisted stretching and joint release within a comfortable range; finishes with gentle relaxation.',
    [[60, 600000], [75, 750000], [90, 850000], [120, 1050000]]
  );

  SERVICES['mass-1'] = timed(
    'Massage đá nóng — Hot Stone Massage', 'Hot Stone Massage',
    'Hơi ấm từ đá kết hợp cùng dầu massage và những động tác chậm rãi mang đến cảm giác ấm áp, dễ chịu. Đây là lựa chọn phù hợp khi bạn muốn thả lỏng và tận hưởng một khoảng nghỉ yên tĩnh.',
    'Soothing warmth from heated stones combined with massage oil and slow rhythmic strokes creates a comforting, tranquil escape.',
    'Massage cơ thể bằng dầu; kết hợp đá ấm tại các vùng được chăm sóc; điều chỉnh nhiệt độ và lực theo cảm nhận của bạn; hoàn thiện bằng massage nhẹ nhàng.',
    'Oil body massage paired with warm stones placed and glided along treated areas; stone warmth and pressure are tailored to your comfort; finished with gentle strokes.',
    [[75, 620000], [90, 700000], [120, 950000]]
  );

  SERVICES['mass-shiatsu-brochure'] = timed(
    'Massage Shiatsu — Shiatsu Massage', 'Shiatsu Massage',
    'Shiatsu sử dụng kỹ thuật ấn bằng ngón tay và lòng bàn tay, kết hợp nhịp tác động có kiểm soát để giúp cơ thể thả lỏng. Liệu trình phù hợp với khách yêu thích cảm giác day ấn thay vì chỉ xoa vuốt.',
    'Shiatsu uses rhythmic finger and palm pressure along the body to release tension — ideal for guests who prefer focused acupressure over light stroking.',
    'Day ấn tại các vùng lưng, vai, tay và chân; điều chỉnh lực theo cảm nhận; kết hợp các động tác thả lỏng nhẹ nhàng.',
    'Focused acupressure on the back, shoulders, arms and legs with pressure tailored to your comfort, completed with relaxing movements.',
    [[60, 470000], [75, 580000], [90, 680000], [120, 900000]]
  );

  SERVICES['mass-back-brochure'] = timed(
    'Massage lưng, đầu và vai — Back, Head & Shoulder Massage', 'Back, Head & Shoulder Massage',
    'Dành sự chăm sóc cho những vùng thường căng mỏi sau khi ngồi lâu, mang hành lý hoặc di chuyển nhiều. Liệu trình tập trung vào lưng, vai, gáy và đầu, phù hợp khi bạn muốn thư giãn một vùng cụ thể thay vì massage toàn thân.',
    'Targeted relief for areas that get stiff after sitting long, carrying luggage or travelling. Focuses specifically on the back, shoulders, neck and head.',
    'Xoa bóp vùng lưng và vai; day ấn vùng cổ gáy với lực phù hợp; massage đầu nhẹ nhàng.',
    'Massage of the back and shoulders, tailored acupressure on the neck and upper back, and a calming head massage.',
    [[30, 250000], [45, 350000], [60, 470000], [75, 550000], [90, 650000]]
  );

  SERVICES['mass-4'] = timed(
    'Massage bốn tay — Four-Hand Massage', 'Four-Hand Massage',
    'Trải nghiệm massage với hai kỹ thuật viên cùng thực hiện, phối hợp nhịp nhàng để chăm sóc cơ thể. Sự đồng điệu trong từng động tác mang đến cảm giác được nâng niu và thư giãn xuyên suốt liệu trình.',
    'Two therapists work in synchronized harmony to massage your entire body, delivering a deeply pampering, seamless sensation from start to finish.',
    'Trao đổi mức lực mong muốn; hai kỹ thuật viên phối hợp massage các vùng cơ thể; chú trọng sự cân đối và thoải mái trong từng thao tác.',
    'Consultation on preferred pressure; two therapists perform synchronized strokes across the body focusing on balance and continuous comfort.',
    [[60, 1000000], [90, 1450000], [120, 1900000]]
  );

  // ===== 2. Massage và chăm sóc chân — Foot Massage & Foot Care =====
  SERVICES['foot-vn-brochure'] = timed(
    'Massage chân Việt Nam — Vietnamese Foot Massage', 'Vietnamese Foot Massage',
    'Dành cho đôi chân một khoảng nghỉ sau những giờ đi bộ hoặc đứng lâu. Các động tác xoa bóp và day ấn tại bàn chân, cổ chân và bắp chân giúp mang lại cảm giác nhẹ nhàng, dễ chịu.',
    'Give your feet a refreshing rest after hours of walking or standing. Kneading and reflexology pressure on the feet, ankles and calves bring light, soothing relief.',
    'Massage bàn chân và gót chân; day ấn lòng bàn chân với lực vừa phải; chăm sóc cổ chân và bắp chân; kết thúc bằng các động tác vuốt nhẹ.',
    'Foot and heel massage, medium-pressure sole acupressure, ankle and calf massage, finishing with gentle soothing strokes.',
    [[30, 200000], [45, 300000], [60, 380000], [75, 450000]]
  );

  SERVICES['foot-thai-brochure'] = timed(
    'Massage chân Thái — Thai Foot Massage', 'Thai Foot Massage',
    'Liệu trình kết hợp massage và day ấn theo phong cách Thái, tập trung chăm sóc đôi chân mệt mỏi. Lực tác động được điều chỉnh theo cảm nhận để bạn thoải mái thư giãn sau một ngày di chuyển.',
    'Combines Thai-style massage and strong reflexology pressing to revive tired feet, with pressure adjusted to your comfort after a long day on the move.',
    'Massage bàn chân, lòng bàn chân và cổ chân với lực massage mạnh; kết hợp day ấn và chăm sóc bắp chân; thả lỏng nhẹ nhàng khi kết thúc.',
    'Firm massage of the feet, soles and ankles combined with acupressure and calf care, ending with gentle relaxation.',
    [[30, 250000], [45, 350000], [60, 490000], [75, 550000]]
  );

  SERVICES['foot-spa-brochure'] = timed(
    'Chăm sóc chân kết hợp tẩy tế bào chết — Foot Spa', 'Foot Spa (Scrub & Massage)',
    'Kết hợp làm mịn da và thư giãn đôi chân trong cùng một liệu trình. Bước tẩy tế bào chết nhẹ nhàng làm sạch lớp da chết trên bề mặt, tiếp nối bằng massage để mang lại cảm giác mềm mại và dễ chịu.',
    'Combines skin smoothing and foot relaxation in one session. Gentle exfoliation clears rough dead skin, followed by a soothing massage.',
    'Chà gót chân và chú trọng phần da thô ráp, Tẩy tế bào chết vùng chân bằng hạt cà phê tự nhiên; làm sạch sản phẩm; massage bàn chân và bắp chân.',
    'Heel scrubbing focusing on rough skin, natural coffee scrub exfoliation, rinsing clean, and relaxing foot and calf massage.',
    [[60, 420000], [75, 520000]],
    { totalLabelVi: 'Tổng thời lượng', totalLabelEn: 'Total duration', notesVi: ['Thời lượng trên bao gồm cả tẩy tế bào chết và massage.'], notesEn: ['Duration above includes both foot scrub exfoliation and massage.'] }
  );

  SERVICES['foot-ivy-coconut-brochure'] = {
    vi: {
      title: 'Chăm sóc chân chuyên biệt Ivy — Ivy Foot Spa',
      intro: ['Nâng niu đôi chân với sự kết hợp giữa tẩy tế bào chết, massage và mặt nạ dừa. Liệu trình vừa chăm sóc bề mặt da, vừa mang đến khoảng nghỉ thư thái cho đôi chân sau một ngày dài.'],
      stepsTitle: 'Nội dung chăm sóc:',
      steps: [
        ['', 'Chà gót chân và chú trọng vùng da khô ráp.'],
        ['', 'Tẩy tế bào chết bằng hạt cafe tự nhiên.'],
        ['', 'Massage bàn chân và bắp chân.'],
        ['', 'Đắp mặt nạ dừa, giúp bổ sung độ ẩm và làm mềm da.']
      ],
      price: 'Giá: 700.000 VNĐ',
      meta: ['Thời lượng: Vui lòng liên hệ spa để được xác nhận khi đặt lịch.']
    },
    en: {
      title: 'Ivy Foot Spa (Scrub, Massage & Coconut Mask)',
      intro: ['Pamper your feet with a luxury blend of exfoliation, massage and a hydrating coconut mask — caring for dry skin while deeply relaxing tired legs.'],
      stepsTitle: 'The treatment includes:',
      steps: [
        ['', 'Heel scrubbing with extra care for dry, rough areas.'],
        ['', 'Exfoliation with natural coffee grounds.'],
        ['', 'Foot and calf massage.'],
        ['', 'Hydrating coconut mask to replenish moisture and soften skin.']
      ],
      price: 'Price: 700,000 VND',
      meta: ['Duration: Please confirm with the spa when booking.']
    }
  };

  // ===== 3. Chăm sóc da mặt & 4. Chăm sóc cơ thể =====
  const single = (viTitle, enTitle, viIntro, enIntro, viStepsTitle, enStepsTitle, viSteps, enSteps, minutes, price, viNote, enNote) => ({
    vi: { title: viTitle, intro: [viIntro], care: viSteps, careLabel: viStepsTitle, meta: [minutes ? 'Thời lượng: ' + minutes + ' phút' : ''], price: 'Giá: ' + fmt(price, 'vi'), notes: viNote ? [viNote] : [] },
    en: { title: enTitle, intro: [enIntro], care: enSteps, careLabel: enStepsTitle, meta: [minutes ? 'Duration: ' + minutes + ' minutes' : ''], price: 'Price: ' + fmt(price, 'en'), notes: enNote ? [enNote] : [] }
  });

  SERVICES['facial-basic-care'] = single(
    'Chăm sóc da mặt cơ bản — Basic Facial Care', 'Basic Facial Care',
    'Làm mới làn da với liệu trình làm sạch và dưỡng ẩm nhẹ nhàng. Kết hợp chăm sóc da cùng massage thư giãn, dịch vụ mang đến cảm giác sạch thoáng và mềm mại sau một ngày bận rộn.',
    'Refresh your complexion with gentle cleansing, soothing facial massage and hydration — leaving your skin clean and soft after a busy day.',
    'Các bước chăm sóc đề xuất:', 'Recommended steps:',
    'Tẩy trang, rửa mặt, tẩy tế bào chết phù hợp, massage mặt, đắp mặt nạ và dưỡng ẩm.',
    'Makeup removal, cleansing, tailored exfoliation, facial massage, mask and moisturising.',
    60, 450000
  );

  SERVICES['facial-whitening-moisture'] = single(
    'Chăm sóc da sáng khỏe và cấp ẩm — Brightening & Hydrating Facial', 'Brightening & Hydrating Facial',
    'Dành cho làn da thiếu ẩm, kém tươi tắn một khoảng thời gian chăm sóc. Liệu trình chú trọng làm sạch, bổ sung độ ẩm và dưỡng da, giúp bề mặt da mềm mại và vẻ ngoài tươi sáng hơn.',
    'Designed for dehydrated or dull skin, focusing on deep cleansing, moisture replenishment and brightening care for a softer, fresher glow.',
    'Các bước chăm sóc đề xuất:', 'Recommended steps:',
    'Tẩy trang, rửa mặt, tẩy tế bào chết phù hợp, massage, sử dụng sản phẩm dưỡng sáng và cấp ẩm, đắp mặt nạ, dưỡng ẩm hoàn thiện.',
    'Makeup removal, cleansing, tailored exfoliation, massage, brightening & hydrating serum, mask and finishing moisturiser.',
    60, 550000
  );

  SERVICES['facial-acnes-care'] = single(
    'Chăm sóc da mụn — Acne-Prone Skin Facial', 'Acne-Prone Skin Facial',
    'Liệu trình dành cho làn da dễ nổi mụn, chú trọng làm sạch và chăm sóc nhẹ nhàng theo tình trạng thực tế. Kỹ thuật viên trao đổi trước khi thực hiện để lựa chọn các bước phù hợp, hạn chế thao tác gây kích ứng.',
    'Gentle, customised care for acne-prone skin focusing on thorough cleansing and calming congested areas. Your therapist consults beforehand to avoid irritation.',
    'Các bước chăm sóc đề xuất:', 'Recommended steps:',
    'Kiểm tra tình trạng da, tẩy trang, làm sạch, chăm sóc vùng bít tắc phù hợp, đắp mặt nạ làm dịu và dưỡng ẩm.',
    'Skin assessment, makeup removal, gentle cleansing, targeted care for congested areas, soothing mask and moisturising.',
    90, 700000,
    'Việc lấy nhân mụn, nếu phù hợp, cần được tư vấn và thống nhất trước khi thực hiện.',
    'Extraction, if suitable, will always be discussed and agreed with you before starting.'
  );

  SERVICES['facial-anti-aging-collagen'] = single(
    'Chăm sóc da chống lão hóa với mặt nạ collagen — Anti-Aging Collagen Facial', 'Anti-Aging Collagen Facial',
    'Nâng niu làn da với liệu trình kết hợp làm sạch, massage và mặt nạ collagen. Dịch vụ chú trọng dưỡng ẩm, mang lại cảm giác mềm mại và vẻ ngoài tươi tắn cho làn da có dấu hiệu khô, thiếu sức sống.',
    'Pamper dry or tired skin with cleansing, facial massage and a collagen mask for deep hydration and a revitalised, supple appearance.',
    'Các bước chăm sóc đề xuất:', 'Recommended steps:',
    'Tẩy trang, rửa mặt, tẩy tế bào chết phù hợp, massage mặt, sử dụng sản phẩm dưỡng da, đắp mặt nạ collagen và dưỡng ẩm hoàn thiện.',
    'Makeup removal, cleansing, tailored exfoliation, facial massage, nourishing treatment, collagen mask and finishing moisturiser.',
    90, 900000
  );

  SERVICES['body-scrub-coffee-salt'] = single(
    'Tẩy tế bào chết cơ thể bằng muối cà phê — Coffee Salt Body Scrub', 'Coffee Salt Body Scrub',
    'Làm mới bề mặt da với sản phẩm tẩy tế bào chết muối cà phê. Các thao tác nhẹ nhàng giúp loại bỏ lớp tế bào chết, mang lại cảm giác sạch và mịn hơn.',
    'Renew your skin with our natural coffee salt scrub. Gentle exfoliating strokes remove dead cells for clean, silky-smooth skin.',
    'Nội dung chăm sóc:', 'Treatment details:',
    'Thoa sản phẩm lên cơ thể, massage tẩy tế bào chết với lực phù hợp, làm sạch sản phẩm sau khi hoàn tất.',
    'Application of coffee salt scrub, gentle exfoliating massage with suitable pressure, and thorough rinsing afterwards.',
    30, 350000
  );

  SERVICES['body-scrub-coffee-massage'] = {
    vi: {
      title: 'Tẩy tế bào chết muối cà phê kết hợp massage — Coffee Salt Body Scrub & Massage',
      intro: ['Chăm sóc làn da và thư giãn cơ thể trong cùng một trải nghiệm. Bước tẩy tế bào chết giúp làm mịn bề mặt da, kết hợp massage để bạn thả lỏng và tận hưởng cảm giác dễ chịu.'],
      careLabel: 'Nội dung chăm sóc:',
      care: 'Tẩy tế bào chết cơ thể bằng muối cà phê, làm sạch sản phẩm và massage thư giãn.',
      meta: ['Tổng thời lượng: 60 phút, bao gồm cả tẩy tế bào chết và massage.'],
      price: 'Giá: 620.000 VNĐ'
    },
    en: {
      title: 'Coffee Salt Body Scrub & Massage',
      intro: ['Care for your skin and unwind your body in one session — smoothing exfoliation followed by a relaxing massage.'],
      careLabel: 'Treatment details:',
      care: 'Full-body coffee salt exfoliation, cleansing rinse, and a relaxing massage.',
      meta: ['Total duration: 60 minutes, including both body scrub and massage.'],
      price: 'Price: 620,000 VND'
    }
  };

  // ===== 5. Các gói chăm sóc kết hợp — Spa Packages =====
  SERVICES['pkg-2h'] = {
    vi: {
      title: 'Gói chăm sóc 2 giờ — Body Massage & Facial Package',
      intro: ['Dành hai giờ để nghỉ ngơi và chăm sóc bản thân với massage toàn thân kết hợp chăm sóc da mặt. Một lựa chọn thuận tiện khi bạn muốn vừa thả lỏng cơ thể, vừa làm mới làn da.'],
      stepsTitle: 'Gói dịch vụ bao gồm:',
      steps: [
        ['Massage cơ thể — 75 phút', 'Chăm sóc các vùng cơ thể, điều chỉnh lực theo nhu cầu.'],
        ['Chăm sóc da mặt — 45 phút', 'Làm sạch, massage, đắp mặt nạ và dưỡng ẩm phù hợp.']
      ],
      meta: ['Tổng thời lượng: 120 phút'],
      price: 'Giá trọn gói: 900.000 VNĐ'
    },
    en: {
      title: '2-Hour Spa Package — Body Massage & Facial',
      intro: ['Spend two restful hours combining a full body massage and facial care — a convenient way to relax your body and refresh your skin.'],
      stepsTitle: 'The package includes:',
      steps: [
        ['Body massage — 75 minutes', 'Full-body care with pressure tailored to your preference.'],
        ['Facial care — 45 minutes', 'Cleansing, facial massage, mask and moisturising.']
      ],
      meta: ['Total duration: 120 minutes'],
      price: 'Package price: 900,000 VND'
    }
  };

  SERVICES['pkg-3h'] = {
    vi: {
      title: 'Gói chăm sóc 3 giờ — Body Massage, Facial & Head Spa Package',
      intro: ['Tận hưởng ba giờ chăm sóc kết hợp massage cơ thể, chăm sóc da mặt và gội đầu dưỡng sinh. Liệu trình phù hợp khi bạn muốn dành một khoảng nghỉ dài để được chăm chút từ cơ thể đến mái tóc.'],
      stepsTitle: 'Gói dịch vụ bao gồm:',
      steps: [
        ['Massage cơ thể', '90 phút.'],
        ['Chăm sóc da mặt và gội đầu dưỡng sinh', 'Tổng cộng 90 phút.'],
        ['Tặng kèm', 'Vệ sinh tai.']
      ],
      meta: ['Thời lượng gói: 180 phút'],
      price: 'Giá trọn gói: 1.650.000 VNĐ'
    },
    en: {
      title: '3-Hour Spa Package — Body Massage, Facial & Head Spa',
      intro: ['Enjoy three indulgent hours combining body massage, facial care and nourishing head spa — ideal for complete head-to-toe renewal.'],
      stepsTitle: 'The package includes:',
      steps: [
        ['Body massage', '90 minutes.'],
        ['Facial care & nourishing head spa', '90 minutes combined.'],
        ['Complimentary', 'Ear cleaning.']
      ],
      meta: ['Package duration: 180 minutes'],
      price: 'Package price: 1,650,000 VND'
    }
  };

  SERVICES['pkg-4h'] = {
    vi: {
      title: 'Gói chăm sóc 4 giờ — Complete Spa Experience',
      intro: ['Tạm gác lịch trình bận rộn để tận hưởng gói chăm sóc kết hợp massage, tẩy tế bào chết cơ thể, chăm sóc da mặt và dưỡng tóc. Từng phần của liệu trình mang đến thời gian nghỉ ngơi và chăm chút cho bản thân.'],
      stepsTitle: 'Gói dịch vụ bao gồm:',
      steps: [
        ['Massage cơ thể', '90 phút.'],
        ['Tẩy tế bào chết cơ thể', '60 phút.'],
        ['Chăm sóc da mặt và chăm sóc tóc', 'Tổng cộng 90 phút.'],
        ['Tặng kèm', 'Vệ sinh tai.'],
        ['Phục vụ miễn phí', 'Đồ uống và đồ ăn nhẹ miễn phí.']
      ],
      meta: ['Thời lượng gói: 240 phút'],
      price: 'Giá trọn gói: 1.900.000 VNĐ'
    },
    en: {
      title: '4-Hour Package — Complete Spa Experience',
      intro: ['Leave your schedule behind for four tranquil hours of body massage, body scrub, facial and hair care — with complimentary drinks and light snacks.'],
      stepsTitle: 'The package includes:',
      steps: [
        ['Body massage', '90 minutes.'],
        ['Body scrub exfoliation', '60 minutes.'],
        ['Facial & hair care', '90 minutes combined.'],
        ['Complimentary', 'Ear cleaning.'],
        ['Refreshments', 'Free drinks and light snacks.']
      ],
      meta: ['Package duration: 240 minutes'],
      price: 'Package price: 1,900,000 VND'
    }
  };

  // ===== 6. Chăm sóc móng — Nail Services =====
  const NAILS = {
    vi: {
      title: 'Chăm sóc và làm đẹp móng tại IVY LUXE SPA',
      intro: ['Chăm chút đôi tay và đôi chân với các dịch vụ vệ sinh móng, sơn màu, sơn gel và tạo kiểu. Nhân viên tư vấn dựa trên tình trạng móng và mẫu bạn lựa chọn, đồng thời xác nhận tổng chi phí trước khi thực hiện.'],
      tables: [
        { head: ['Dịch vụ', 'Nội dung', 'Giá'], rows: [
          ['Chăm sóc móng chân cơ bản — Basic Pedicure', 'Làm sạch, cắt và giũa móng, chăm sóc da quanh móng; không bao gồm sơn màu', '150.000 VNĐ'],
          ['Chăm sóc móng tay cơ bản — Basic Manicure', 'Làm sạch, cắt và giũa móng, chăm sóc da quanh móng; không bao gồm sơn màu', '150.000 VNĐ'],
          ['Chăm sóc và sơn gel móng chân — Gel Pedicure', 'Chăm sóc móng chân, tạo dáng và sơn gel', '380.000 VNĐ'],
          ['Chăm sóc và sơn gel móng tay — Gel Manicure', 'Chăm sóc móng tay, tạo dáng và sơn gel', '380.000 VNĐ'],
          ['Sơn thường — Regular Nail Polish', 'Sơn màu thông thường theo lựa chọn', '280.000 VNĐ'],
          ['Sửa và làm sạch móng — Nail Repair / Cleaning', 'Chỉnh sửa, làm sạch móng theo tình trạng thực tế', '180.000 VNĐ'],
          ['Gắn móng giả kèm sơn gel — Nail Tips with Gel Color', 'Gắn móng giả, chỉnh dáng và sơn gel', '580.000 VNĐ'],
          ['Nối dài móng bằng gel kèm sơn màu — Gel Extension with Color', 'Tạo độ dài, định hình móng bằng gel và sơn màu', '750.000 VNĐ'],
          ['Dặm gel — Gel Refill', 'Bổ sung phần gel mọc dài, chỉnh lại dáng móng', '600.000 VNĐ'],
          ['Dặm bột — Acrylic Refill', 'Bổ sung phần bột mọc dài, chỉnh lại dáng móng', '850.000 VNĐ']
        ] },
        { title: 'Các lựa chọn trang trí trên bảng giá:', head: ['Kiểu trang trí', 'Mô tả', 'Giá niêm yết'], rows: [
          ['French Tip', 'Tạo đường viền màu ở đầu móng', '150.000 VNĐ'],
          ['Cat Eye', 'Hiệu ứng ánh sáng mắt mèo', '200.000 VNĐ'],
          ['Ombré', 'Hiệu ứng chuyển màu', '200.000 VNĐ'],
          ['Stone / Charm', 'Trang trí bằng đá hoặc charm', '180.000 VNĐ']
        ] }
      ],
      notes: [
        'Thời gian thực hiện: Được tư vấn khi đặt lịch, tùy dịch vụ, tình trạng móng và mẫu trang trí.',
        'Vui lòng thông báo nếu cần tháo gel, móng giả hoặc lớp bột cũ. Nhân viên sẽ xác nhận chi phí tháo và tổng chi phí hoàn thiện trước khi thực hiện.',
        'Bảo hành miễn phí 7 ngày theo chính sách của spa.'
      ]
    },
    en: {
      title: 'Nail Services at IVY LUXE SPA',
      intro: ['Pamper your hands and feet with manicures, pedicures, gel polish, extensions and nail art. Our nail technicians advise based on your nail condition and chosen design, confirming total pricing before starting.'],
      tables: [
        { head: ['Service', 'Details', 'Price'], rows: [
          ['Basic Pedicure', 'Cleaning, cutting, filing and cuticle care; polish not included', '150,000 VND'],
          ['Basic Manicure', 'Cleaning, cutting, filing and cuticle care; polish not included', '150,000 VND'],
          ['Gel Pedicure', 'Toenail care, shaping and gel polish', '380,000 VND'],
          ['Gel Manicure', 'Fingernail care, shaping and gel polish', '380,000 VND'],
          ['Regular Nail Polish', 'Classic colour polish of your choice', '280,000 VND'],
          ['Nail Repair / Cleaning', 'Nail repair and cleaning based on actual condition', '180,000 VND'],
          ['Nail Tips with Gel Color', 'Soft tips application, shaping and gel colour', '580,000 VND'],
          ['Gel Extension with Color', 'Sculpted gel length extension with colour', '750,000 VND'],
          ['Gel Refill', 'Gel infill for regrowth and reshaping', '600,000 VND'],
          ['Acrylic Refill', 'Acrylic infill for regrowth and reshaping', '850,000 VND']
        ] },
        { title: 'Nail art & decoration options:', head: ['Style', 'Description', 'List price'], rows: [
          ['French Tip', 'Coloured tip finish', '150,000 VND'],
          ['Cat Eye', 'Magnetic cat-eye shimmer effect', '200,000 VND'],
          ['Ombré', 'Smooth gradient colour blend', '200,000 VND'],
          ['Stone / Charm', 'Crystals or charm accents', '180,000 VND']
        ] }
      ],
      notes: [
        'Duration: Advised when booking depending on service, nail condition and design complexity.',
        'Please let us know if you need existing gel, tips or acrylic removed. Removal and total costs are confirmed before starting.',
        'Complimentary 7-day warranty under our spa policy.'
      ]
    }
  };

  // ===== 7. Nối mi, uốn mi & chân mày =====
  const LASH = {
    vi: {
      title: 'Chăm sóc mi và chân mày — Lash & Brow Services',
      intro: ['Hoàn thiện vẻ ngoài với các dịch vụ nối mi, uốn mi và nhuộm chân mày. Nhân viên trao đổi về kiểu dáng mong muốn và kiểm tra tình trạng mi, chân mày trước khi thực hiện.'],
      tables: [{ head: ['Dịch vụ', 'Nội dung', 'Giá'], rows: [
        ['Nối mi — Eyelash Extensions', 'Làm sạch mi, tư vấn dáng mi, gắn sợi mi nối và kiểm tra hoàn thiện', '650.000 VNĐ'],
        ['Uốn mi — Lash Lift / Curl', 'Làm sạch, định hình và tạo độ cong cho mi thật', '350.000 VNĐ'],
        ['Tháo mi nối — Eyelash Extension Removal', 'Sử dụng sản phẩm chuyên dụng để tháo mi nối và làm sạch', '250.000 VNĐ'],
        ['Nhuộm chân mày — Eyebrow Tinting', 'Tư vấn màu, chuẩn bị vùng chân mày và nhuộm màu phù hợp', '250.000 VNĐ']
      ] }],
      notes: ['Thời gian thực hiện: Được xác nhận khi đặt lịch, tùy dịch vụ và tình trạng thực tế.']
    },
    en: {
      title: 'Lash & Brow Services',
      intro: ['Enhance your look with lash extensions, lash lift or eyebrow tinting. Our technicians check your natural lashes and brows and agree on the style before starting.'],
      tables: [{ head: ['Service', 'Details', 'Price'], rows: [
        ['Eyelash Extensions', 'Lash cleansing, style consultation, extension application and final check', '650,000 VND'],
        ['Lash Lift / Curl', 'Cleansing, shaping and curling your natural lashes', '350,000 VND'],
        ['Eyelash Extension Removal', 'Gentle removal with dedicated remover and cleansing', '250,000 VND'],
        ['Eyebrow Tinting', 'Shade consultation, brow prep and tailored tinting', '250,000 VND']
      ] }],
      notes: ['Duration: Confirmed when booking depending on the service and natural condition.']
    }
  };

  // ===== 8. Wax lông — Waxing =====
  const WAX = {
    vi: {
      title: 'Wax lông theo vùng — Waxing Services',
      intro: ['Chăm sóc vùng da mong muốn bằng phương pháp wax, giúp loại bỏ lông tạm thời và mang lại bề mặt da gọn gàng hơn. Nhân viên kiểm tra vùng da, trao đổi phạm vi thực hiện và chăm sóc làm dịu sau wax.'],
      care: 'Làm sạch và chuẩn bị da, thực hiện wax theo vùng, làm sạch phần sáp còn lại và thoa sản phẩm làm dịu phù hợp.',
      careLabel: 'Các bước thực hiện:',
      tables: [{ head: ['Vùng thực hiện', 'Giá'], rows: [
        ['Cằm — Chin', '180.000 VNĐ'], ['Nửa chân, vùng cẳng chân — Lower Legs', '380.000 VNĐ'], ['Toàn bộ chân — Full Legs', '550.000 VNĐ'],
        ['Lưng — Back', '450.000 VNĐ'], ['Nách — Underarms', '180.000 VNĐ'], ['Viền bikini — Bikini Line', '380.000 VNĐ'],
        ['Bikini toàn phần — Full Bikini', '550.000 VNĐ'], ['Mép trên — Upper Lip', '180.000 VNĐ'],
        ['Tạo dáng chân mày bằng wax — Eyebrow Waxing', '180.000 VNĐ'], ['Ngực — Chest', '480.000 VNĐ'],
        ['Nửa cánh tay — Half Arms', '250.000 VNĐ'], ['Toàn bộ cánh tay — Full Arms', '350.000 VNĐ']
      ] }],
      notes: ['Thời gian thực hiện: Được tư vấn theo vùng wax khi đặt lịch.', 'Vui lòng thông báo nếu da đang kích ứng hoặc đang sử dụng sản phẩm điều trị tại vùng cần wax.']
    },
    en: {
      title: 'Waxing Services',
      intro: ['Gentle waxing by area for smooth, neat skin. Our staff inspect the skin, agree on the exact area and apply soothing after-wax care.'],
      care: 'Skin cleansing and prep, gentle waxing by area, removing any residue and applying a soothing post-wax lotion.',
      careLabel: 'Steps:',
      tables: [{ head: ['Area', 'Price'], rows: [
        ['Chin', '180,000 VND'], ['Lower Legs', '380,000 VND'], ['Full Legs', '550,000 VND'],
        ['Back', '450,000 VND'], ['Underarms', '180,000 VND'], ['Bikini Line', '380,000 VND'],
        ['Full Bikini', '550,000 VND'], ['Upper Lip', '180,000 VND'],
        ['Eyebrow Waxing', '180,000 VND'], ['Chest', '480,000 VND'],
        ['Half Arms', '250,000 VND'], ['Full Arms', '350,000 VND']
      ] }],
      notes: ['Duration: Advised per area when booking.', 'Please inform us if your skin is irritated or currently using medicated skincare on the waxing area.']
    }
  };

  ['nail-1', 'nail-2', 'nail-3', 'nail-4', 'nail-5', 'nail-6', 'nail-7', 'nail-8', 'nail-9', 'nail-10', 'nail-11'].forEach((i) => { SERVICES[i] = NAILS; });
  ['eye-1', 'eye-2', 'eye-3', 'eye-4'].forEach((i) => { SERVICES[i] = LASH; });
  ['wax-1', 'wax-2', 'wax-3', 'wax-5', 'wax-6', 'wax-7', 'wax-8', 'wax-9', 'wax-10', 'wax-11', 'wax-12'].forEach((i) => { SERVICES[i] = WAX; });

  root.IVY_SERVICE_DETAILS = SERVICES;

  const tableHtml = (t) => `
    ${t.title ? `<h4 class="combo-detail-h">${esc(t.title)}</h4>` : ''}
    <div class="combo-detail-table-wrap"><table class="combo-detail-table">
      <thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;

  // Mở popup Chi tiết liệu trình (luôn mở chi tiết cho 100% dịch vụ, kể cả dịch vụ ngoài file Word dùng fallbackItem)
  root.ivyOpenComboDetails = function (id, lang, onBook, fallbackItem) {
    const isVi = lang === 'vi';
    const entry = SERVICES[id];
    let c = entry ? (isVi ? entry.vi : entry.en) : null;

    if (!c && fallbackItem) {
      const name = fallbackItem['name_' + lang] || fallbackItem.name_en || fallbackItem.name_vi;
      const desc = fallbackItem['desc_' + lang] || fallbackItem.desc_en || fallbackItem.desc_vi;
      const duration = fallbackItem['duration_' + lang] || fallbackItem.duration_en || fallbackItem.duration_vi;
      const priceText = fallbackItem.price_vnd_max
        ? `${fmt(fallbackItem.price_vnd, isVi ? 'vi' : 'en')} – ${fmt(fallbackItem.price_vnd_max, isVi ? 'vi' : 'en')}`
        : fmt(fallbackItem.price_vnd || 0, isVi ? 'vi' : 'en');
      c = {
        title: name,
        intro: [desc],
        meta: [duration ? (isVi ? 'Thời lượng: ' + duration : 'Duration: ' + duration) : ''],
        price: (isVi ? 'Giá niêm yết: ' : 'Listed price: ') + priceText,
        notes: [
          isVi
            ? 'Tặng kèm tiện ích miễn phí tại IVY LUXE SPA (48 Hà Trung): tắm nóng lạnh miễn phí, gửi hành lý miễn phí & hỗ trợ đặt xe sân bay giá rẻ.'
            : 'Includes complimentary perks at IVY LUXE SPA (48 Ha Trung): free shower, free luggage storage & budget airport car booking.'
        ]
      };
    }
    if (!c) return false;

    const bookLabel = isVi ? 'ĐẶT LỊCH NGAY' : 'BOOK NOW';
    const closeLabel = isVi ? 'Đóng' : 'Close';
    const closingDefault = isVi ? NOTE_BOOK_VI : NOTE_BOOK_EN;

    const old = document.getElementById('combo-detail-modal');
    if (old) old.remove();

    const stepsHtml = c.steps
      ? `<h4 class="combo-detail-h">${esc(c.stepsTitle || '')}</h4>
         <ul class="combo-detail-steps">${c.steps.map((s) => `<li>${s[0] ? `<strong>${esc(s[0])}:</strong> ` : ''}${esc(s[1])}</li>`).join('')}</ul>`
      : '';
    const careHtml = c.care ? `<p class="combo-detail-text"><strong>${esc(c.careLabel || (isVi ? 'Nội dung chăm sóc:' : 'The treatment includes:'))}</strong> ${esc(c.care)}</p>` : '';
    const tablesHtml = (c.table ? [c.table] : c.tables || []).map(tableHtml).join('');
    const metaLines = (c.meta || []).filter(Boolean);
    const metaHtml = metaLines.length || c.price
      ? `<p class="combo-detail-meta">${metaLines.map(esc).join('<br>')}${c.price ? `${metaLines.length ? '<br>' : ''}<strong class="combo-detail-price">${esc(c.price)}</strong>` : ''}</p>`
      : '';
    const notesHtml = (c.notes || []).map((n) => `<p class="combo-detail-note">${esc(n)}</p>`).join('');
    const closing = c.closing || closingDefault;

    const wrap = document.createElement('div');
    wrap.id = 'combo-detail-modal';
    wrap.className = 'combo-detail-overlay';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', c.title);
    wrap.setAttribute('data-no-translate', '1');
    wrap.innerHTML = `
      <div class="combo-detail-box">
        <button type="button" class="combo-detail-close" aria-label="${closeLabel}">&times;</button>
        <h3 class="combo-detail-title">${esc(c.title)}</h3>
        ${c.sub ? `<p class="combo-detail-sub">${esc(c.sub)}</p>` : ''}
        ${(c.intro || []).map((p) => `<p class="combo-detail-text">${esc(p)}</p>`).join('')}
        ${careHtml}
        ${stepsHtml}
        ${tablesHtml}
        ${metaHtml}
        ${notesHtml}
        ${closing ? `<p class="combo-detail-text">${esc(closing)}</p>` : ''}
        <div class="combo-detail-actions">
          <button type="button" class="btn-book-service-now combo-detail-book"><i class="fa fa-calendar-check-o"></i> ${bookLabel}</button>
          <button type="button" class="combo-detail-cancel">${closeLabel}</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add('combo-detail-open');

    const close = () => {
      wrap.remove();
      document.body.classList.remove('combo-detail-open');
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    wrap.querySelector('.combo-detail-close').addEventListener('click', close);
    wrap.querySelector('.combo-detail-cancel').addEventListener('click', close);
    wrap.querySelector('.combo-detail-book').addEventListener('click', () => { close(); if (onBook) onBook(); });
    return true;
  };

  // =========================================================================
  // ALBUM ẢNH THỰC TẾ 3 TẦNG (TẦNG 1, TẦNG 2, TẦNG 3) & BỘ SƯU TẬP SPA
  // =========================================================================
  const SPACE_GALLERIES = {
    floor1: {
      title_vi: 'TẦNG 1 – SẢNH CHỜ TIẾP ĐÓN, FOOT MASSAGE & NAIL STUDIO',
      title_en: 'FLOOR 1 – RECEPTION LOUNGE, FOOT MASSAGE & NAIL STUDIO',
      bookingService: 'Sảnh Tiếp Đón & Foot Massage – 48 Hà Trung',
      photos: [
        { src: 'assets/images/spaces/floor1_01_lobby_wide.jpg', vi: 'Toàn cảnh sảnh tiếp đón & khu ghế Foot Massage tầng 1 – 48 Hà Trung', en: 'Main reception hall & plush Foot Massage lounge on Floor 1 – 48 Ha Trung' },
        { src: 'assets/images/spaces/floor1_02_nail_wall.jpg', vi: 'Tường kệ sơn gel chính hãng & biển hiệu Ivy Luxe Spa tầng 1', en: 'Curated gel polish display wall & Ivy Luxe Spa Nail Studio on Floor 1' },
        { src: 'assets/images/spaces/floor1_03_tea_table_lounge.jpg', vi: 'Khu bàn trà đón khách & không gian làm Nail sáng thoáng tầng 1', en: 'Welcome tea table & bright nail care lounge on Floor 1' },
        { src: 'assets/images/spaces/floor1_04_reception_desk.jpg', vi: 'Quầy lễ tân & danh thiếp IVY Luxe Spa tại Số 48 phố Hà Trung', en: 'IVY Luxe Spa front desk & hospitality counter at 48 Ha Trung' }
      ]
    },
    floor3: {
      title_vi: 'TẦNG 3 – KHU PHÒNG TRỊ LIỆU VIP MASSAGE BODY',
      title_en: 'FLOOR 3 – VIP BODY MASSAGE TREATMENT SUITES',
      bookingService: 'Phòng Trị Liệu VIP Tầng 3 – 48 Hà Trung',
      photos: [
        { src: 'assets/images/spaces/floor3_01_vip_beds_curtains.jpg', vi: 'Phòng trị liệu tầng 3 với giường massage rộng & rèm che riêng tư', en: 'Floor 3 body therapy suite with spacious beds and privacy curtains' },
        { src: 'assets/images/spaces/floor3_02_vip_suite_perspective.jpg', vi: 'Không gian giường trị liệu sạch sẽ, chuẩn bị khăn sạch chu đáo tầng 3', en: 'Freshly prepared therapy beds with plush linens & private drapes on Floor 3' },
        { src: 'assets/images/spaces/floor3_03_vip_golden_ceiling.jpg', vi: 'Phòng Massage Body tầng 3 với trần vòm ánh sáng vàng ấm thư giãn', en: 'Warm-lit golden-ceiling Body Massage suite on Floor 3' }
      ]
    },
    floor2: {
      title_vi: 'TẦNG 2 – KHU DƯỠNG SINH & GỘI ĐẦU THẢO DƯỢC',
      title_en: 'FLOOR 2 – NOURISHING HEAD SPA & WELLNESS SANCTUARY',
      bookingService: 'Khu Gội Đầu Dưỡng Sinh Tầng 2 – 48 Hà Trung',
      photos: [
        { src: 'assets/images/spaces/floor2_01_led_mirrors_salon.jpg', vi: 'Khu vực gương đèn LED sấy tóc & chỉnh trang sau liệu trình tầng 2', en: 'Illuminated LED mirror hair-drying & styling area on Floor 2' },
        { src: 'assets/images/spaces/floor2_02_headspa_beds_row.jpg', vi: 'Dãy giường gội đầu dưỡng sinh & bồn gội hiện đại tầng 2', en: 'Row of nourishing Head Spa beds with wash basins on Floor 2' },
        { src: 'assets/images/spaces/floor2_03_headspa_suite_full.jpg', vi: 'Không gian phòng dưỡng sinh tầng 2 yên tĩnh, có rèm ngăn riêng tư', en: 'Tranquil Floor 2 Head Spa & facial care room with privacy curtains' }
      ]
    }
  };

  const GALLERY_PHOTOS = [
    { src: 'assets/images/gallery/gallery_01_nail_polish_wall.jpg', vi: 'Không gian kệ sơn gel cao cấp tại IVY LUXE SPA & NAIL', en: 'Premium Gel Nail Polish Wall at IVY LUXE SPA & NAIL' },
    { src: 'assets/images/gallery/gallery_02_nail_polish_closeup.jpg', vi: 'Bộ sưu tập màu sơn gel chính hãng đa dạng', en: 'Curated Gel Polish Collection – Nail Salon Hanoi Old Quarter' },
    { src: 'assets/images/gallery/gallery_03_reception_lobby_wide.jpg', vi: 'Sảnh lễ tân & không gian đón tiếp tại Số 48 phố Hà Trung', en: 'Main Reception & Welcome Lounge at 48 Ha Trung, Hanoi Old Quarter' },
    { src: 'assets/images/gallery/gallery_04_brand_card_reception.jpg', vi: 'Quầy lễ tân IVY LUXE SPA – 48 Hà Trung, Hoàn Kiếm', en: 'IVY LUXE SPA Front Desk – 48 Ha Trung, Hoan Kiem' },
    { src: 'assets/images/gallery/gallery_05_foot_massage_lounge.jpg', vi: 'Khu vực ghế Foot Massage êm ái, thư giãn đôi chân', en: 'Plush Foot Massage Lounge near Hoan Kiem Lake' },
    { src: 'assets/images/spaces/floor2_02_headspa_beds_row.jpg', vi: 'Khu giường gội đầu dưỡng sinh hiện đại tại Tầng 2', en: 'Modern Nourishing Head Spa Sanctuary on Floor 2' },
    { src: 'assets/images/spaces/floor2_01_led_mirrors_salon.jpg', vi: 'Khu gương đèn LED sấy tóc & làm đẹp tại Tầng 2', en: 'LED Mirror Hair Styling & Finishing Corner on Floor 2' },
    { src: 'assets/images/spaces/floor2_03_headspa_suite_full.jpg', vi: 'Toàn cảnh phòng dưỡng sinh có rèm che riêng tư Tầng 2', en: 'Private Curtained Head Spa Suite on Floor 2' },
    { src: 'assets/images/gallery/gallery_06_massage_suite_golden.jpg', vi: 'Phòng trị liệu Massage Body ánh sáng ấm áp Tầng 3', en: 'Warm-Lit Body Massage Suite in Hanoi Old Quarter' },
    { src: 'assets/images/gallery/gallery_07_private_massage_beds.jpg', vi: 'Không gian giường massage riêng tư có rèm ngăn kín đáo', en: 'Private Massage Beds with Curtain Partitions' },
    { src: 'assets/images/gallery/gallery_08_therapy_room_wide.jpg', vi: 'Phòng trị liệu toàn thân rộng rãi, sạch thoáng', en: 'Spacious & Tranquil Full-Body Therapy Room' },
    { src: 'assets/images/gallery/gallery_09_cozy_treatment_suite.jpg', vi: 'Phòng chăm sóc cơ thể & da mặt ấm cúng', en: 'Cozy Body & Facial Treatment Suite' },
    { src: 'assets/images/gallery/gallery_10_plush_massage_bed.jpg', vi: 'Giường trị liệu chuẩn bị khăn sạch chu đáo cho từng khách', en: 'Freshly Prepared Massage Bed for Every Guest' }
  ];

  function openPhotoLightbox(photos, title, startIdx, bookingService) {
    if (!photos || !photos.length) return;
    let idx = typeof startIdx === 'number' && startIdx >= 0 && startIdx < photos.length ? startIdx : 0;
    const isVi = getLang() === 'vi';
    const bookText = isVi ? 'ĐẶT LỊCH TRẢI NGHIỆM' : 'BOOK AN APPOINTMENT';
    const hintText = isVi ? 'Số 48 phố Hà Trung, Hoàn Kiếm · Mở cửa 09:00 – 23:00' : '48 Ha Trung, Hoan Kiem, Hanoi · Open 09:00 – 23:00';

    const old = document.getElementById('ivy-gallery-modal');
    if (old) old.remove();

    const wrap = document.createElement('div');
    wrap.id = 'ivy-gallery-modal';
    wrap.className = 'ivy-gallery-modal-overlay';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', title);
    wrap.setAttribute('data-no-translate', '1');
    wrap.innerHTML = `
      <div class="ivy-gallery-modal-box">
        <div class="ivy-gallery-modal-header">
          <h3 class="ivy-gallery-modal-title"><i class="fa fa-camera" style="margin-right:8px;"></i>${esc(title)}</h3>
          <button type="button" class="ivy-gallery-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="ivy-gallery-hero-stage">
          <button type="button" class="ivy-gallery-nav-btn ivy-gallery-nav-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>
          <img class="ivy-gallery-hero-img" src="" alt="IVY Luxe Spa in Hanoi Old Quarter">
          <button type="button" class="ivy-gallery-nav-btn ivy-gallery-nav-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>
        </div>
        <div class="ivy-gallery-caption-bar">
          <span class="ivy-gallery-caption-text"></span>
          <strong class="ivy-gallery-counter" style="color:#D4AF37;"></strong>
        </div>
        <div class="ivy-gallery-thumbs-grid">
          ${photos.map((p, i) => `
            <button type="button" class="ivy-gallery-thumb-btn" data-idx="${i}" title="${esc(isVi ? p.vi : p.en)}">
              <img src="${p.src}" alt="${esc(isVi ? p.vi : p.en)}" loading="lazy">
            </button>
          `).join('')}
        </div>
        <div class="ivy-gallery-footer-cta">
          <span style="font-size:0.85rem; color:#D8D2C5;"><i class="fa fa-map-marker" style="color:#D4AF37; margin-right:6px;"></i>${esc(hintText)}</span>
          <button type="button" class="btn-book-service-now ivy-gallery-book-btn"><i class="fa fa-calendar-check-o"></i> ${esc(bookText)}</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add('combo-detail-open');

    const heroImg = wrap.querySelector('.ivy-gallery-hero-img');
    const capText = wrap.querySelector('.ivy-gallery-caption-text');
    const counter = wrap.querySelector('.ivy-gallery-counter');
    const thumbs = wrap.querySelectorAll('.ivy-gallery-thumb-btn');

    function renderSlide(newIdx) {
      idx = (newIdx + photos.length) % photos.length;
      const item = photos[idx];
      heroImg.src = item.src;
      heroImg.alt = isVi ? item.vi : item.en;
      capText.textContent = isVi ? item.vi : item.en;
      counter.textContent = `${idx + 1} / ${photos.length}`;
      thumbs.forEach((btn, i) => btn.classList.toggle('active', i === idx));
    }

    const close = () => {
      wrap.remove();
      document.body.classList.remove('combo-detail-open');
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') renderSlide(idx + 1);
      else if (e.key === 'ArrowLeft') renderSlide(idx - 1);
    };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    wrap.querySelector('.ivy-gallery-modal-close').addEventListener('click', close);
    wrap.querySelector('.ivy-gallery-nav-prev').addEventListener('click', () => renderSlide(idx - 1));
    wrap.querySelector('.ivy-gallery-nav-next').addEventListener('click', () => renderSlide(idx + 1));
    thumbs.forEach((btn) => btn.addEventListener('click', () => renderSlide(Number(btn.getAttribute('data-idx')))));
    wrap.querySelector('.ivy-gallery-book-btn').addEventListener('click', () => {
      close();
      if (typeof root.ivyOpenBookingForService === 'function') {
        root.ivyOpenBookingForService(bookingService || 'IVY SPECIAL - COMBO 1 (HOT) - 90 MIN');
      }
    });

    renderSlide(idx);
  }

  root.ivyOpenSpaceGallery = function (spaceKey) {
    const g = SPACE_GALLERIES[spaceKey];
    if (!g) return;
    const isVi = getLang() === 'vi';
    openPhotoLightbox(g.photos, isVi ? g.title_vi : g.title_en, 0, g.bookingService);
  };

  root.ivyOpenGalleryLightbox = function (startIdx) {
    const isVi = getLang() === 'vi';
    const title = isVi ? 'BỘ SƯU TẬP HÌNH ẢNH THỰC TẾ IVY LUXE SPA' : 'IVY LUXE SPA REAL PHOTO GALLERY';
    openPhotoLightbox(GALLERY_PHOTOS, title, startIdx || 0, 'IVY SPECIAL - COMBO 1 (HOT) - 90 MIN');
  };

  function bindAllTriggers() {
    // 3 thẻ Không Gian 48 Hà Trung (Tầng 1, Tầng 3, Tầng 2)
    document.querySelectorAll('.js-space-gallery').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        root.ivyOpenSpaceGallery(el.getAttribute('data-space'));
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          root.ivyOpenSpaceGallery(el.getAttribute('data-space'));
        }
      });
    });

    // Nút Chi tiết liệu trình trên 4 thẻ Combo trang chủ
    document.querySelectorAll('.js-promo-detail').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-service-id');
        if (typeof root.ivyShowServiceDetails === 'function') {
          root.ivyShowServiceDetails(id);
        } else {
          root.ivyOpenComboDetails(id, getLang(), () => {
            if (typeof root.ivyOpenBookingForService === 'function') {
              root.ivyOpenBookingForService(btn.getAttribute('data-service') || '');
            }
          });
        }
      });
    });

    // Bộ sưu tập ảnh & nút VIEW ALL PHOTOS
    document.querySelectorAll('.js-gallery-lightbox').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        root.ivyOpenGalleryLightbox(Number(el.getAttribute('data-idx') || 0));
      });
    });
    const viewAllBtn = document.querySelector('[data-i18n="guests_btn_more"]');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', (e) => {
        e.preventDefault();
        root.ivyOpenGalleryLightbox(0);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAllTriggers);
  } else {
    bindAllTriggers();
  }
})(window);
