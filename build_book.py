import json, pathlib, re

root = pathlib.Path(__file__).parent / 'dist'
book=[]
breakdowns={}
def L(id,title,pattern,explain,note,examples,parts):
    breakdowns[id]=parts
    return dict(id=id,title=title,pattern=pattern,explain=explain,note=note,examples=examples,drills=[[f'Say “{en}”',kn] for kn,en in examples[1:]])
def C(id,title,scene,intro,dialogue,words,lessons):
    book.append(dict(id=id,title=title,scene=scene,alt={'gate':'Family members greeting one another.','tea':'A family tea break.','rain':'Two people sharing an umbrella.','porch':'A couple making plans.'}[scene],intro=intro,dialogue=dialogue,words=words,lessons=lessons))

C('at-the-gate','At the gate','gate','Kirti arrives at Rahul’s family home. Mihir opens the door and Rahul introduces her.',[
 ['Mihir','niinu Kirti aa?','Are you Kirti?'],['Kirti','haudhu. naanu Kirti.','Yes. I’m Kirti.'],['Rahul','idhu nanna thamma Mihir.','This is my younger brother Mihir.'],['Mihir','idhu ninna bag aa?','Is this your bag?'],['Kirti','alla. adhu Rahul bag.','No. That’s Rahul’s bag.']],
 [['idhu / adhu','this / that'],['haudhu / alla','yes / no (identity)'],['nanna / ninna','my / your (familiar)'],['anna / thamma','older brother / younger brother']], [
 L('identity','Say who or what something is','person or thing + identity','Kannada can identify someone without a separate word for “is.” Put the identity after the person or thing. nanna means “my.”','Names retain their usual spelling throughout. idhu is “this”; ee means “this” before a noun, as in ee bag.',[['naanu Rahul.','I’m Rahul.'],['idhu nanna bag.','This is my bag.'],['Mihir nanna thamma.','Mihir is my younger brother.']],[['naanu','I'],['Rahul','the identity']]),
 L('identity-question','Check a guess','identity + aa?','Use a long aa sound to check an identity. With names and borrowed nouns we show aa separately so that the name stays readable.','haudhu confirms the guess. Kannada also joins this question ending to words, as in beeku → beekaa.',[['niinu Kirti aa?','Are you Kirti?'],['idhu ninna bag aa?','Is this your bag?'],['adhu nanna bag aa?','Is that my bag?']],[['niinu','you, familiar'],['Kirti','the proposed identity'],['aa?','question ending']]),
 L('identity-negative','Correct an identification','identity + alla','Use alla after the identity you want to reject. You can answer with alla alone, then explain.','alla rejects an identity. illa means something is absent. You will meet illa in Chapter 2.',[['idhu nanna bag alla.','This isn’t my bag.'],['adhu ninna bag alla.','That isn’t your bag.'],['Mihir nanna anna alla.','Mihir isn’t my older brother.']],[['idhu','this'],['nanna bag','my bag'],['alla','is not']])])

C('where-is-everyone','Where is everyone?','gate','Mamatha and Bharath are getting ready for a family visit. Rahul looks for his parents and the house key.',[
 ['Rahul','amma elli idhdhaare?','Where’s Mum?'],['Bharath','amma maneyalli idhdhaare.','Mum is at home.'],['Rahul','illi niiru idheyaa?','Is there water here?'],['Bharath','idhe. chaavi illi idhe.','There is. The key is here.'],['Mihir','nanna bag illi illa.','My bag isn’t here.']],
 [['amma / appa','mum / dad'],['illi / alli / elli','here / there / where'],['maneyalli','at home'],['chaavi','key']], [
 L('where','Ask where someone is','person + elli + being form?','elli asks “where.” Use idhdhaare for elders and respectfully mentioned adults. Use idhdhaane for a familiar male and idhdhaale for a familiar female.','Respectful avaru can refer to one person. idhe is for a thing. It does not replace every person’s “is.”',[['amma elli idhdhaare?','Where’s Mum?'],['Mihir elli idhdhaane?','Where’s Mihir?'],['Kirti elli idhdhaale?','Where’s Kirti?']],[['amma','mum'],['elli','where'],['idhdhaare?','is, respectful']]),
 L('presence','Say what is there','thing + idhe / person + idhdhaare','idhe says a thing is present. For a person, choose the appropriate form of iru, “be.” maneyalli means “at home.”','We keep the relaxed spoken idhdhaare. In faster speech you may hear maneyalli shortened to maneeli.',[['illi niiru idhe.','There’s water here.'],['amma maneyalli idhdhaare.','Mum is at home.'],['chaavi illi idhe.','The key is here.']],[['illi','here'],['niiru','water'],['idhe','is present']]),
 L('availability','Ask what is available','thing + idheyaa? → idhe / illa','Turn idhe into idheyaa to ask about presence. Answer idhe for “there is” and illa for “there isn’t.”','For an elder, idhdhaaraa? asks “Are they there?” Compare the identity question in Chapter 1.',[['illi niiru idheyaa?','Is there water here?'],['illi kaafi illa.','There’s no coffee here.'],['appa maneyalli idhdhaaraa?','Is Dad at home?']],[['illi','here'],['niiru','water'],['idheyaa?','is there?']])])

C('tea-for-the-family','Tea for the family','tea','Meera, Mamatha’s older sister, arrives with her husband Prashanth and their daughters Riya and Aria. Mamatha offers drinks.',[
 ['Mamatha','akka, nimage chahaa beekaa?','Older sister, would you like tea?'],['Meera','haudhu. nanage chahaa beeku.','Yes. I’d like tea.'],['Prashanth','nanage kaafi beeku.','I’d like coffee.'],['Aria','nanage kaafi beeda. niiru saaku.','I don’t want coffee. Water is enough.'],['Riya','nanage kuu da chahaa beeku.','I’d like tea too.']],
 [['akka','older sister'],['chahaa / kaafi','tea / coffee'],['nanage / nimage','to me / to you (respectful)'],['saaku','enough']], [
 L('want','Say what you want','nanage + thing + beeku','Use nanage, “to me,” with beeku. This says something is wanted or needed. With a drink, it is a useful way to order or accept an offer.','Use ninage for a close friend and nimage for respectful “to you.” naanu and nanage have different jobs.',[['nanage chahaa beeku.','I want tea.'],['nanage niiru beeku.','I need water.'],['nimage kaafi beeku.','You want coffee.']],[['nanage','to me'],['chahaa','tea'],['beeku','is wanted']]),
 L('want-question','Offer someone something','nimage + thing + beekaa?','beekaa is the question form of beeku. Include nimage with an elder or guest, or leave the person out when it is obvious.','ninage chahaa beekaa? works with a close friend. Kannada does not require an English-style “do” in this question.',[['nimage chahaa beekaa?','Would you like tea?'],['ninage niiru beekaa?','Do you want water?'],['kaafi beekaa?','Would you like coffee?']],[['nimage','to you, respectful'],['chahaa','tea'],['beekaa?','wanted?']]),
 L('decline','Decline and say what will do','thing + beeda / thing + saaku','beeda means “not wanted.” saaku means “enough,” so niiru saaku says water will do.','Keep beeda and beeku distinct. After an action stem, beeda becomes a request not to do it, covered later.',[['nanage kaafi beeda.','I don’t want coffee.'],['niiru saaku.','Water is enough.'],['chahaa beeda. kaafi beeku.','I don’t want tea. I want coffee.']],[['nanage','to me'],['kaafi','coffee'],['beeda','not wanted']])])

C('usual-routine','The usual routine','tea','Rahul and Kirti talk about their day. Mihir mentions Anjali, his girlfriend, and Riya brings up her boyfriend Manas.',[
 ['Kirti','niinu dhinaa eenu maadthiyaa?','What do you do every day?'],['Rahul','naanu dhinaa kelasa maadthiini.','I work every day.'],['Mihir','Anjali Kannada kaliyuthaale.','Anjali learns Kannada.'],['Riya','Manas dhinaa oodhthaane.','Manas reads every day.'],['Kirti','naanu kuudaa Kannada kaliyuthiini.','I learn Kannada too.']],
 [['dhinaa','every day'],['kelasa','work'],['eenu','what'],['kuudaa','also / too']], [
 L('nonpast','Talk about a routine','naanu + action ending in -thiini','For everyday routines, maadthiini means “I do” and hoogthiini means “I go.” Put the action at the end. dhinaa makes the daily routine explicit.','The same form describes future plans with a future time word. Short spoken stems such as maad- and bar- are used consistently here.',[['naanu dhinaa kelasa maadthiini.','I work every day.'],['naanu dhinaa chahaa kudithiini.','I drink tea every day.'],['naanu dhinaa oodhthiini.','I read every day.']],[['naanu','I'],['dhinaa','every day'],['kelasa maadthiini','work']]),
 L('person-endings','Change who does it','naanu -thiini / avanu -thaane / avalu -thaale / avaru -thaare','Kannada changes the action ending with the subject. Rahul maadthaane, Kirti maadthaale, and amma maadthaare use the same action with different endings.','Use respectful -thaare for Bharath, Mamatha, Meera, and Prashanth. Names alone do not remove the need for agreement.',[['Rahul kelasa maadthaane.','Rahul works.'],['Kirti kelasa maadthaale.','Kirti works.'],['amma kelasa maadthaare.','Mum works.']],[['Rahul','the person'],['kelasa','work'],['maadthaane','does, familiar male']]),
 L('also','Add someone to the picture','person + kuudaa + rest of sentence','Put kuudaa after a person or thing to add “too.” Keep the verb ending matched to the person.','naavu means “we.” Its nonpast ending is -thiivi. naavuu is another common way of saying “we too,” but kuudaa keeps this pattern easy to see.',[['naanu kuudaa barthiini.','I’ll come too.'],['Kirti kuudaa barthaale.','Kirti will come too.'],['naavu kuudaa hoogthiivi.','We’ll go too.']],[['naanu','I'],['kuudaa','too'],['barthiini','will come']])])

C('rain-delay','The rain delay','rain','A shower delays everyone. Rahul asks Mihir about yesterday, and Riya checks whether Manas came.',[
 ['Rahul','niinu ninne elli hoodhe?','Where did you go yesterday?'],['Mihir','naanu Anjali manege hoodhe.','I went to Anjali’s house.'],['Riya','Manas bandhanaa?','Did Manas come?'],['Mihir','haudhu, bandha.','Yes, he came.'],['Kirti','naanu ninne baralilla.','I didn’t come yesterday.']],
 [['ninne','yesterday'],['male','rain'],['manege','to the house / home'],['bandha','he came']], [
 L('past','Say what happened','naanu + past form','Learn the past as a new form. barthiini becomes bandhe, “I came”; hoogthiini becomes hoodhe, “I went.” maadidhe means “I did.”','A first-person past form often also serves familiar “you.” Third-person endings differ, for example bandha “he came” and bandhalu “she came.”',[['naanu ninne bandhe.','I came yesterday.'],['naanu manege hoodhe.','I went home.'],['naanu kelasa maadidhe.','I did the work.']],[['naanu','I'],['ninne','yesterday'],['bandhe','came']]),
 L('past-question','Ask about yesterday','niinu + past form + yaa?','With a familiar “you,” add yaa after a past form ending in e. bandhe becomes bandheyaa? “Did you come?” A male third-person bandha becomes bandhanaa?','The familiar questions here use niinu. With elders, learn respectful past forms as a separate pattern. The index labels them explicitly.',[['niinu ninne bandheyaa?','Did you come yesterday?'],['niinu manege hoodheyaa?','Did you go home?'],['Manas bandhanaa?','Did Manas come?']],[['niinu','you, familiar'],['ninne','yesterday'],['bandheyaa?','did you come?']]),
 L('past-negative','Say what did not happen','action infinitive + illa','baralilla means “didn’t come,” hoogalilla “didn’t go,” and maadalilla “didn’t do.” These negatives work across persons.','Fast speech often shortens maadalilla to maadlilla. We keep the fuller form so the pieces are easier to recognise.',[['naanu ninne baralilla.','I didn’t come yesterday.'],['Mihir hoogalilla.','Mihir didn’t go.'],['naanu kelasa maadalilla.','I didn’t do the work.']],[['naanu','I'],['ninne','yesterday'],['baralilla','did not come']])])

C('tomorrows-plan','Tomorrow’s plan','porch','Rahul and Kirti arrange an outing. Riya and Manas may join; Mihir wants to bring Anjali.',[
 ['Kirti','naale eenu maadthiyaa?','What will you do tomorrow?'],['Rahul','naanu sanje barthiini.','I’ll come in the evening.'],['Kirti','aaru gantege sigoona.','Let’s meet at six.'],['Mihir','naanu Anjali jothe barthiini.','I’ll come with Anjali.'],['Riya','Manas yaavaaga barthaane?','When will Manas come?']],
 [['naale','tomorrow'],['sanje','evening'],['aaru gantege','at six o’clock'],['jothe','with']], [
 L('future','Use the routine form for plans','future time + nonpast action','With naale “tomorrow,” the same nonpast form becomes a future plan. You do not need a separate future conjugation for these everyday conversations.','maadthiini is “I do” or “I’ll do.” maadtha idhdhiini is “I’m doing.” The ongoing form gets its own lesson in Chapter 9.',[['naanu naale barthiini.','I’ll come tomorrow.'],['Kirti sanje barthaale.','Kirti will come in the evening.'],['naavu naale hoogthiivi.','We’ll go tomorrow.']],[['naanu','I'],['naale','tomorrow'],['barthiini','will come']]),
 L('suggestion','Suggest doing something together','action + -oona','sigoona means “let’s meet.” hoogoona means “let’s go” and maadoona “let’s do it.” These include the speaker and the other person.','A rising question tone makes hoogoona? into “Shall we go?” It is a suggestion, rather than the ordinary future “we’ll go.”',[['naale sigoona.','Let’s meet tomorrow.'],['manege hoogoona.','Let’s go home.'],['chahaa maadoona.','Let’s make tea.']],[['naale','tomorrow'],['sigoona','let’s meet']]),
 L('when','Ask when someone will come','yaavaaga + action?','Put yaavaaga “when” before the action. maadthiyaa is a familiar “you” question, and barthiiraa is respectful.','In a question-word question the question word often carries enough information. Manas yaavaaga barthaane? keeps the ordinary third-person ending.',[['Manas yaavaaga barthaane?','When will Manas come?'],['niinu yaavaaga barthiyaa?','When will you come?'],['niivu yaavaaga barthiiraa?','When will you come? (respectful)']],[['Manas','the person'],['yaavaaga','when'],['barthaane?','will come']])])

C('one-small-favor','One small favour','tea','Bharath and Mamatha prepare lunch. Rahul offers help while Meera asks Mihir for water.',[
 ['Meera','Mihir, swalpa niiru kodi.','Mihir, please give me a little water.'],['Mihir','sari.','Okay.'],['Rahul','amma, naanu chahaa maadalaa?','Mum, shall I make tea?'],['Mamatha','maadu.','Do it.'],['Kirti','nanage ivatthu barakke aagalla.','I can’t come today.']],
 [['swalpa','a little'],['sari','okay'],['ivatthu','today'],['kodi','give, polite']], [
 L('request','Ask someone to do something','polite action form','kodi is a polite “give,” maadi “do,” hoogi “go,” and banni “come.” swalpa softens many everyday requests.','Use the polite form with elders, guests, and unfamiliar people. A familiar command like maadu is normal from Mamatha to her son.',[['swalpa niiru kodi.','Please give me a little water.'],['illi banni.','Please come here.'],['ee kelasa maadi.','Please do this work.']],[['swalpa','a little'],['niiru','water'],['kodi','give, polite']]),
 L('offer','Offer to do something','naanu + action in -alaa?','maadalaa? asks “Shall I do it?” baralaa? asks “Shall I come?” The offer concerns the speaker’s action.','Compare maadoona “let’s do it” with maadalaa? “shall I do it?” Learn the whole endings before trying new verbs.',[['naanu chahaa maadalaa?','Shall I make tea?'],['naanu baralaa?','Shall I come?'],['naanu hoogalaa?','Shall I go?']],[['naanu','I'],['chahaa','tea'],['maadalaa?','shall I make?']]),
 L('ability','Say whether an action is possible','nanage + action in -akke + aagutthe / aagalla','nanage barakke aagutthe means “I can come,” literally that coming works for me. aagalla makes it impossible. This is useful for availability and practical ability.','barakke is conversational. aagalla says the action does not work or is not possible. bahudhu covers permission or possibility, rather than every kind of learned skill.',[['nanage barakke aagutthe.','I can come.'],['nanage ivatthu barakke aagalla.','I can’t come today.'],['ninage naale barakke aagutthaa?','Can you come tomorrow?']],[['nanage','for me'],['barakke','to come'],['aagutthe','is possible']])])

C('see-you-tomorrow','See you tomorrow','porch','The family agrees on a plan. Aria wants tea, Mihir checks the rain, and Rahul and Kirti arrange to meet.',[
 ['Aria','nanage chahaa ishta.','I like tea.'],['Riya','nanage kuudaa. aadha re, iiga beeda.','Me too. But I don’t want any now.'],['Mihir','male bandhare, manege hoogoona.','If it rains, let’s go home.'],['Rahul','sari. naale sigoona.','Okay. See you tomorrow.'],['Kirti','naanu sanje barthiini.','I’ll come in the evening.']],
 [['ishta','liked / a liking'],['aadhare','but'],['iiga','now'],['male bandhare','if it rains']], [
 L('like','Talk about what you like','nanage + thing + ishta','Use nanage again, this time with ishta. nanage chahaa ishta means “I like tea.” ishta illa means “don’t like.”','Wanting a drink now and liking it in general are different. beeku expresses wanting; ishta expresses liking.',[['nanage chahaa ishta.','I like tea.'],['nanage kaafi ishta illa.','I don’t like coffee.'],['ninage chahaa ishtaa?','Do you like tea?']],[['nanage','to me'],['chahaa','tea'],['ishta','liked']]),
 L('but','Add a contrasting detail','sentence + aadhare + sentence','Use aadhare to join a statement to a contrasting detail. Each side can keep the word order you already know.','You may hear aadre in faster speech. We use aadhare throughout to keep one spelling for the form.',[['chahaa idhe, aadhare kaafi illa.','There’s tea, but there’s no coffee.'],['nanage chahaa ishta, aadhare iiga beeda.','I like tea, but I don’t want any now.'],['naanu barthiini, aadhare Mihir baralla.','I’ll come, but Mihir won’t.']],[['chahaa idhe','there is tea'],['aadhare','but'],['kaafi illa','there is no coffee']]),
 L('if','Make a simple condition','condition in -are + result','bandhare means “if someone comes.” male bandhare means “if it rains.” maadidhare means “if someone does it.” Follow with what happens then.','The conditional does not change for I, you, or she in this pattern. Learn hoogalilla “didn’t go” separately from hoogalla “won’t go / don’t go.”',[['male bandhare, manege hoogoona.','If it rains, let’s go home.'],['niinu bandhare, naanu barthiini.','If you come, I’ll come.'],['samaya idhdhare, sigoona.','If there’s time, let’s meet.']],[['male','rain'],['bandhare','if it comes'],['manege hoogoona','let’s go home']])])

C('more-things-to-do','More things to do','tea','Bharath checks on the preparations. Mamatha makes tea, Mihir reads, and the couples make plans for the next day.',[
 ['Bharath','Rahul, iiga eenu maadtha idhdhiiyaa?','Rahul, what are you doing now?'],['Rahul','naanu chahaa maadtha idhdhiini.','I’m making tea.'],['Mihir','naanu pusthaka oodhtha idhdhiini.','I’m reading a book.'],['Mamatha','naale beega barabeeku.','You need to come early tomorrow.'],['Riya','sari. Manas jothe barthiini.','Okay. I’ll come with Manas.'],['Manas','naale yaavaaga sigoona?','When shall we meet tomorrow?'],['Anjali','naanu kuudaa sanje barthiini.','I’ll come in the evening too.']],
 [['pusthaka','book'],['beega','early / quickly'],['maadtha idhdhiini','I am doing'],['barabeeku','need to come']], [
 L('ongoing','Say what is happening now','action in -tha / -thaa + being form','maadtha idhdhiini is “I’m doing.” hoogtha idhdhiini is “I’m going.” Keep the auxiliary visible as a separate word here. The person ending is on idhdhiini.','With a familiar man use idhdhaane, with a familiar woman idhdhaale, and with an elder idhdhaare. Some speakers lengthen the a before the auxiliary.',[['naanu chahaa maadtha idhdhiini.','I’m making tea.'],['Kirti hoogtha idhdhaale.','Kirti is going.'],['amma chahaa maadtha idhdhaare.','Mum is making tea.']],[['naanu','I'],['chahaa','tea'],['maadtha','doing / making'],['idhdhiini','am']]),
 L('more-past','Use more everyday past forms','kudidhe / thindhe / noodidhe / oodhidhe','Different verbs have different past stems. kudidhe is “I drank,” thindhe “I ate,” noodidhe “I saw,” and oodhidhe “I read.” Use the index to compare them.','In thindhe the first th and the dh are dental stops. In kudidhe the first d is curled back, while dh is dental. Avoid turning th into the English sound in “thin.”',[['naanu niiru kudidhe.','I drank water.'],['naanu thindhe.','I ate.'],['naanu pusthaka oodhidhe.','I read a book.']],[['naanu','I'],['niiru','water'],['kudidhe','drank']]),
 L('need-and-dont','Say what needs doing','action in -a + beeku / beeda / beedi','barabeeku means “need to come.” maadabeeku means “need to do.” A negative instruction uses beeda for familiar “you” and beedi for respectful “you.”','These are conventional grammatical forms, so the book writes maadabeeku together. Ongoing auxiliary phrases remain spaced. The index includes reference forms even when a lesson does not use them.',[['naale beega barabeeku.','You need to come early tomorrow.'],['naanu kelasa maadabeeku.','I need to do the work.'],['iiga hoogabeedi.','Please don’t go now.']],[['naale','tomorrow'],['beega','early'],['barabeeku','need to come']])])

# Keep the chosen long vowel in familiar nonpast questions throughout.
for chapter in book:
    for turn in chapter['dialogue']:
        turn[1]=turn[1].replace('maadthiyaa','maadthiiyaa').replace('barthiyaa','barthiiyaa')
    for topic in chapter['lessons']:
        for key in ('pattern','explain','note'):
            topic[key]=topic[key].replace('maadthiyaa','maadthiiyaa').replace('barthiyaa','barthiiyaa')
        for key in ('examples','drills'):
            for pair in topic[key]:
                pair[0]=pair[0].replace('maadthiyaa','maadthiiyaa').replace('barthiyaa','barthiiyaa')
                pair[1]=pair[1].replace('maadthiyaa','maadthiiyaa').replace('barthiyaa','barthiiyaa')
book[2]['dialogue'][4][1]='nanage kuudaa chahaa beeku.'
book[7]['dialogue'][1][1]='nanage kuudaa. aadhare, iiga beeda.'
book[4]['lessons'][1]['note']='The familiar questions here use niinu. With elders, learn the respectful past forms as a separate pattern. The index labels them explicitly so that present and past questions stay distinct.'
book[6]['lessons'][2]['note']='barakke is conversational. aagalla says the action does not work or is not possible. bahudhu in the index covers permission or possibility and does not express every kind of learned skill.'

# Each action has the same core reference coverage. Nonpast serves routines and plans.
def forms(root,nonpast,past,part,inf,command,suggest,condition,negative):
    # nonpast is the stem before person endings, past before person endings.
    f=[[root,'Headword']]
    for suffix,label in [('hiini','I'),('hiivi','we'),('hiiya','you, familiar'),('hiiri','you, respectful'),('haane','he'),('haale','she'),('haare','they / respectful person')]:
        f.append([nonpast+suffix,'Nonpast — '+label])
    f += [[nonpast+'hiiyaa','Nonpast question — familiar you'],[nonpast+'hiiraa','Nonpast question — respectful you'],[negative,'Nonpast negative — all persons']]
    for suffix,label in [('e','I / familiar you'),('hvi','we'),('hri','you, respectful'),('ha','he'),('halu','she'),('hru','they / respectful person')]:
        f.append([past+suffix,'Past — '+label])
    f += [[past+'eyaa','Past question — familiar you'],[past+'hraa','Past question — respectful you'],[inf+'lilla','Past negative — all persons']]
    for auxiliary,label in [('idhdhiini','I'),('idhdhiivi','we'),('idhdhiiya','you, familiar'),('idhdhiiri','you, respectful'),('idhdhaane','he'),('idhdhaale','she'),('idhdhaare','they / respectful person')]:
        f.append([part+' '+auxiliary,'Ongoing present — '+label])
    f += [[part+' idhdhe','Ongoing past — I'],[part+' illa','Ongoing negative — all persons'],[inf+'lu','Infinitive'],[command,'Polite instruction'],[inf+'beeda','Negative instruction — familiar'],[inf+'beedi','Negative instruction — respectful'],[suggest,'Let’s / suggestion'],[inf+'laa','Shall I? / offer'],[inf+'beeku','Need to / should'],[inf+'bahudhu','May / possibility'],[inf+'bahudhaa','May I? / permission question'],[condition,'If / conditional']]
    ability=inf+'kke'
    f += [[ability+' aagutthe','Can / practical possibility'],[ability+' aagutthaa','Can you? / practical possibility'],[ability+' aagalla','Cannot / practical impossibility']]
    return f
specs=[
 ['do / make','maadu','maadt','maadidh','maadtha','maada','maadi','maadoona','maadidhare','maadalla'],
 ['go','hoogu','hoogt','hoodh','hoogtha','hooga','hoogi','hoogoona','hoodhare','hoogalla'],
 ['come','baru','bart','bandh','bartha','bara','banni','baroona','bandhare','baralla'],
 ['drink','kudi','kudit','kudidh','kuditha','kudiya','kudiyiri','kudiyoona','kudidhare','kudiyalla'],
 ['eat','thinnu','thint','thindh','thintha','thinna','thinni','thinnoona','thindhare','thinnalla'],
 ['see / look','noodu','noodt','noodidh','noodtha','nooda','noodi','noodoona','noodidhare','noodalla'],
 ['read / study','oodhu','oodht','oodhidh','oodhtha','oodha','oodhi','oodhoona','oodhidhare','oodhalla'],
 ['learn','kali','kaliyut','kalith','kaliyutha','kaliya','kaliyiri','kaliyoona','kalithare','kaliyalla'],
 ['give','kodu','kodt','kott','kodtha','koda','kodi','kodoona','kottare','kodalla'],
 ['bring','tharu','thart','thandh','thartha','thara','thanni','tharoona','thandhare','tharalla'],
 ['meet / be available','sigu','sigt','sikk','sigtha','siga','sigi','sigoona','sikkare','sigalla']]
lex=[]
for meaning,*args in specs:
    row=forms(*args)
    # Past stems ending in dental dh already contain d; add dental h only after removing final h.
    # Map the human-specified past paradigm independently of the nonpast spelling.
    p=args[2]
    pastforms=[p+'e',p+'vi',p+'ri',p+'a',p+'alu',p+'ru']
    # For maadidh-, etc., keep dental dh; for kott-/sikk- the stem itself stays intact.
    for i,v in enumerate(pastforms): row[11+i][0]=v
    row[18][0]=p+'raa'
    lex.append([meaning,args[0],row])
lex += [
 ['be / stay','iru',[[x,y] for x,y in [('iru','Headword / familiar instruction'),('idhdhiini','Present — I'),('idhdhiivi','Present — we'),('idhdhiiya','Present — familiar you'),('idhdhiiri','Present — respectful you'),('idhdhaane','Present — he'),('idhdhaale','Present — she'),('idhdhaare','Present — respectful person / they'),('idhe','Present — thing'),('idheyaa','Question — thing'),('idhdhaaraa','Question — respectful person'),('illa','Present negative'),('idhdhe','Past — I'),('idhdharu','Past — respectful person'),('itthu','Past — thing'),('iralilla','Past negative'),('irthiini','Future — I'),('iralla','Future negative'),('iri','Polite instruction'),('irabeeku','Need to be'),('idhdhare','If there is / if someone is')]]],
 ['want / need','beeku',[[x,y] for x,y in [('beeku','Want / need'),('beekaa','Question'),('beeda','Not wanted'),('beekaagitthu','Was needed'),('beekaagutthe','Will be needed'),('beekaadhare','If needed')]]],
 ['like','ishta',[[x,y] for x,y in [('ishta','Like'),('ishtaa','Question'),('ishta illa','Dislike'),('ishta itthu','Liked in the past'),('ishta iralilla','Did not like in the past'),('ishta idhdhare','If liked')]]],
 ['be enough','saaku',[[x,y] for x,y in [('saaku','Enough'),('saakaa','Question'),('saakaagalla','Not enough'),('saakaayithu','Was enough'),('saakaagutthe','Will be enough')]]],
 ['become / be possible','aagu',[[x,y] for x,y in [('aagu','Headword'),('aagutthe','Happens / is possible — thing'),('aagutthaa','Question — thing'),('aagalla','Not possible'),('aayithu','Happened / done — thing'),('aayithaa','Past question — thing'),('aagalilla','Did not happen'),('aadhare','If it happens'),('aagabeeku','Need to happen')]]]
]
# Avoid overmechanical past spelling for irregular past stems.
for meaning,head,fs in lex:
    if head in ('kali','kodu','sigu'):
        stem={'kali':'kalith','kodu':'kott','sigu':'sikk'}[head]
        for i,s in enumerate(['e','vi','ri','a','alu','ru']): fs[11+i][0]=stem+s
    if head=='kudi':
        for f in fs:
            if f[1]=='Polite instruction': f[0]='kudiyiri'

root.joinpath('book.js').write_text('"use strict";\nconst breakdowns = '+json.dumps(breakdowns,ensure_ascii=False,indent=2)+';\nconst book = '+json.dumps(book,ensure_ascii=False,indent=2)+';\nconst verbLexicon = '+json.dumps(lex,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print(f'{len(book)} chapters, {sum(len(c["lessons"]) for c in book)} lessons, {sum(len(r[2]) for r in lex)} reference forms')
