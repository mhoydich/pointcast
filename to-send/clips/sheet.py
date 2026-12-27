import subprocess,io,sys
from PIL import Image,ImageDraw
ids=sys.argv[1:]; w,h=232,290; S=Image.new('RGB',(2*(4*(w+4)+10),((len(ids)+1)//2)*(h+16)),'#222'); d=ImageDraw.Draw(S)
for i,id in enumerate(ids):
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{id}.mp4'],capture_output=True,text=True).stdout); x0=(i%2)*(4*(w+4)+10); y=(i//2)*(h+16)
    d.text((x0+3,y+2),f'{id} {D:.1f}s',fill='#fff')
    for k,t in enumerate([0,D*.3,D*.66,D-.25]):
        r=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.2f}','-i',f'{id}.mp4','-frames:v','1','-f','image2pipe','-c:v','mjpeg','-q:v','2','-'],capture_output=True).stdout; S.paste(Image.open(io.BytesIO(r)).resize((w,h),Image.LANCZOS),(x0+k*(w+4),y+14))
S.save('sheet.jpg',quality=88); print(S.size)
