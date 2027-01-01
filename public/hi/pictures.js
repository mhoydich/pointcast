/* Sixty small pictures, a dog to a star, drawn by Astra (GPT-6.3) for pointcast.xyz/twelve/ on December 26, 2026.
 * Each is [name, words that mean it, the red part, the ink], the last two as paths in a box of 24 by 24. */
const PICTURES=`dog|puppy|pup|hound|retriever|bark|adopt|pooch|woof;DGqAMDPlIFzmQEqXEWPlSNzmHRhRvVhHz;GNqEQCOqBDIEqMCQEqXDWOqUQSNlQHmIHlGNqGTMTqSTSNmJKvLmPKvLmLNhNlMOzmMOvPqKRJPmMPqORPPmHSvVhRvSmMWvX
rain|flood|wet|leak|storm|umbrella|shower;FQlHQlEWhCzmMQhOlLWhJzmTQhVlSWhQz;GNcANBGGHcHARASHcYGYNTNz
cat|kitten|meow|kitty;EElKIlEMzmUElOIlUMzmKNhOlMQz;EOvElKIhOlUEvOcUYEYEOmILvMmQLvMmMQqKSJQmMQqOSPQmBNlGOmBRlGQmXNlSOmXRlSQ
bird|robin|duck|chick;MPqOKULqUSMSz;CJlKLcJBUBUIlXKlULqTTLSqESCJmQIhQmHNqKQNMmKTvWmOTvW
fish|trout|salmon;CHlJMlCSzmLIlNDlRIz;HMqPCWMqPWHMlCHvSzmPIqMMPQmSMhS
rabbit|bunny|easter;HEqFGJMzmREqTGPMzmKQhOlMSz;HMcAAKALLhNcOAYARMc]ZAZHMmJPhJmPPhPmMSvT
bee|bug|sting;GPqHHSLqWVKTz;FOcGGUIUOcUWFWFOmFOhCmKKvTmOKvTmRNhRmMJcAFKAMJcPAXGMJ
snow|ice|blizzard|frost|ski;MHlQMlMRlIMz;MBvXmCGlWSmCSlWGmJDlMGlPDmJVlMSlPVmDKlGIvFmSTvQlVOmDOlGQvTmSFvIlVK
sun|summer|hot|heat|beach|desert;GMcGESESMcSUGUGM;MBvEmMUvXmBMhEmUMhXmEElGGmSSlUUmEUlGSmSGlUE
moon|sleep|night|campout|dream;SDlTGlWHlTIlSLlRIlOHlRGz;MCcADAVNVqUVWOcLSHHMCz
lake|boat|sail|cruise|canoe|ocean|sea |ferry;KDvNhCz;NCvPmOElVMhOmCPhWlSUhGzmCWhMmQWhV
plane|flight|flew|airport|fly|trip;JKlCGlFElOGz;DOlGPlSDqXBVGlQLlTUlQWlMPlJSvWlHXlCRz
suitcase|vacation|travel|holiday|abroad|packed;FIhIvUhFzmQIhTvUhQz;EHhUqWHWJvSqWUUUhEqCUCSvJqCHEHmIGvEhQvGmKNlNLlPOlMQz
car|drive|road|truck|license|drove;DMhVvRhDz;DMlGFhSlVMvShDzmDMhVmFTvVhHvTmRTvVhTvTmGPhHmRPhS
train|rail|subway;FFhTvMhFz;FRvGqFCMCqTCTGvRzmGLhSmMFvLmIOhJmPOhQmIRlEWmQRlUWmHUhR
bike|bicycle|ride|cycle|rode;EGhKvIhEzmPChUvEhPz;JQcJKBKBQcBWJWJQmXQcXKPKPQcPWXWXQmHIlLQhFlIKhQlLQmPElTQ
tent|camp|hike|mountain;MFlQUhVz;CUlOCmKClWUhCmHUlMKlRUmCGhGmEEvI
house|home|roof|porch|apartment;BMlMClXMz;CMlMDlWMmFMvVhTvMmKUvOhOvUmQGvEhTvJ
box|move|moving|unpack|storage;IFlPDlPIlLKvPlIOz;CHlMClWHvRlMWlCRzmCHlMMlWHmMMvWmQRlTP
key|mortgage|closed;FJcFFLFLJcLNFNFJ;NMcSDEACIqBRKPlRWlWRlUPlSRlQPlROlPMz
hammer|built|fix|renov|tool|repair|shed;DSlNIlQLlGVz;IFqOATHlXLlTPlQMlRLlMGzmNIlCTlFWlQL
paint|art|wall|color;HMlNRlGWlCVlDQz;IMlPGlRHlVDqYCWFlSKlTLlNRzmHNqBOCWqMWMRmLKlPO
scissors|hair|cut|sew;ERqHNKSqHYETzmOSqRNURqTYOUz;FClPQcXLXYQVqNUPQmTClJQcBLBYIVqLUJQ
school|class|pencil|kindergarten|teacher|wrote|write;PElUJlJUlEPz;DPlQClWIlJVlCWzmEPlJUmOFlTKmDUlEV
book|read|library|story;PGlSFvOlQMlPOz;MHqHDCFvTqHRMVqRRWTvFqRDMHvVmFJlJKmFMlJN
grad|college|degree;ELlMPlULvRqMWERz;BJlMElXJlMOzmFMvRqMWTRvMmWKvR
cast|broken arm|fracture|wrist|hospital;GJlOIlRUlJVz;HJlGFqHCLDlNGlPFqRGOJlRPhWvVhLqIVHJmHKlOImJOlPMmKSlQQmSQvV
cold|sick|flu|fever|covid|thermometer;EQlMIlQMlIUlEUz;DQlQDcUAYFVIlIVqBYDQmOGlQImLJlNLmIMlKO
tooth|dentist|teeth;RBhUvIhRzmPDhWvGhPz;MGcDABKFPqI]KRqMMORqR]TPlUKmJFlOH
ring|engag|wedding|marri|propos;GFlJChPlSFlMLz;MKlGFlJChPlSFzmHFhRmJJcANH[QVqYOPJ
sock|baby|born|birth of|newborn;KDhUvIhKzmDPlJVqAXDPz;KDhUvIhKzmLIvNcAMAXIVlSSqVRTJmPSqPOTOmFOlJU
heart|love|kiss|date|anniversary|valentine;MIcDAAMHQlMVlTPcZHRCMI;MHcEAAJEOlMVlUOc[GQBMHz
cake|birthday|party|turned|candles;EMhUvQhEzmMBqHHMHqQGMB;CVhWmEVvMhUvVmEQqHTJQqMTPQqRTUQmMJvM
tomato|sauce;DOcDDVDVOcVZDZDO;EKcAUMZSUqYPUKmGGlMIlSFmILlMIlQKmMIlNCmHOvQ
apple|orchard|fruit;MIcABBYMVcXYYBMI;MIlKCmNGqNBTCqRGNGmFJqBQIVmHMvO
broken cup|mug|tea|coffee|cup;DJhRvRqKZDRz;DJhRvQqK[DQzmSKcYJYQSQmLJlINlMPlKUmHGlGDmNGlMC
bread|bake|sourdough|loaf;EMcECUCUMz;CQcCAWAWQqWTTThFqCTCQmGHlJLmLFlOJmQGlTK
pizza|dinner;DGqMAVGlMWz;DGqMAVGlMWzmFJqMETJmKKvLmPMvNmMQhM
ice cream|gelato;EKcDAVAUKz;FLhTlMXzmGLcBAXASLmIMlOSmPMlKQ
pumpkin|halloween|fall;COcCDWDWOcWYCYCO;MHcADAYMUcYYYDMHmMHcGHGUMUcSUSHMHlKC
flower|tulip|garden|spring|bloom|rose|plants;MFcSAVFRIcXNQRMMcHSBNHIcCEIAMF;MNvWmMUqHVFQqKQMUqOPUQqRUMUmKIcKFOFOIcOLKLKI
tree|christmas|xmas|woods|forest;MClTMhFz;MClUNhRlWThClHNhEzmMTvXmINhN
leaf|autumn|leaves|park;ESqCFVDqUVES;ETqBFVDqVVETlCWmETlQImJOvKmMMhQ
ball|soccer|sport|goal|league;JKlMIlQKlPPhKz;CMcCAWAWMcWZCZCMmMIvDmILlDJmQLlVJmKPlHUmPPlSU
run|race|marathon|shoes|walk|steps;DKlHFlSOlWQvThDz;DKlHFlRNqXNWThDzmDQhVmJLlMJmMNlPL
swim|pool|surf|waves;OJcOEVEVJcVOOOOJ;DOlLJlIFlCHmLJlOOmCQqFTJQqMTPQqSTWQmCUqFXJUqMXPUqSXWU
win|won|prize|trophy|medal;GEhSqSOMQqGOGE;GEhSqSOMQqGOGEmGGhCqCMIMmSGhWqWMQMmMQvUmIVhQ
music|piano|song|choir|concert|sing|band|dance;IGlUDvHlIKz;IScINAQCUqFXISvGlUDvPcUKMNORqRUUP
guitar|rock;ENqJIONqOXGVqATEN;LJqGIHMqAOEUqKYMRqSSPNlWFlTCzmKOlLNmGQlIS
movie|film|photo|camera;IOcIIQIQOcQUIUIO;CHhHlJEhPlRHhWvUhCzmSKhTmIOcIIQIQOcQUIUIO
mail|letter|post|card;CFhWlMOz;CFhWvThCzmCFlMOlWFmDSlJMmVSlPM
fire|fireplace|warm;MCqWKUQqN[FSlGJlJMz;MCqYMTTcK[BTGJlJMzmJVqIRMNqRSPV
washing|laundry|washer;GOcGGSGSOcSWGWGO;EChUvWhEzmEHhUmHFhImHOcHIRIROcRUHUHOmHOlLNlOPlRO
bed|nap|rest;KKhVvQhKz;CFvUmWUvLqWJLKvQmDQhWmCLhIvQ
hat|grandpa;FJhTvNhFz;EMlHEhRlUMqZOVRqMVDRqAOEMzmEMqMPUM
work|job|desk|office;FGhTvPhFz;EEhUvPlXThBlEPzmEPhU
gift|present|surprise;KHhOvVhKz;DHhVvMhDzmFMvVhTvMmMHcBHIAMHcQAXHMH
kite|wind;MClUIlMRz;MClUIlMRlEIzmEIhUmMCvRqMXGV
clock|time|late;MDqVEVMhMz;DMcDAVAVMcVYDYDMmMGvMlRP
star|first|magic;MClPJlXKlRPlTWlMSlFWlHPlBKlJJz;MClPJlXKlRPlTWlMSlFWlHPlBKlJJz`.split('\n').map(r=>{
 let [k,...p]=r.split(';')
 return [k.split('|')[0],RegExp('\\b('+k+')','i'),...p.map(a=>new Path2D('M'+a.replace(/./g,c=>c<'a'?c.charCodeAt()-65+' ':c.toUpperCase())))]
})
