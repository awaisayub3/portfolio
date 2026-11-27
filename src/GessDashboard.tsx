import { useEffect, useRef, useState } from 'react'

const assetPathPrefix = "/assets/gess";
const imgProperty1Calendar = `${assetPathPrefix}/20ddd.svg`;
const imgProperty1Clock = `${assetPathPrefix}/0830c.svg`;
const imgGreyColorHome = `${assetPathPrefix}/8d5d2.svg`;
const imgGVector = `${assetPathPrefix}/84aa3.svg`;
const imgSearchCandidate = `${assetPathPrefix}/d0dcc.svg`;
const imgEllipse60 = `${assetPathPrefix}/8a424.png`;
const imgGroup = `${assetPathPrefix}/e9e2b.svg`;
const imgAllIcons = `${assetPathPrefix}/b3030.svg`;
const imgFrame = `${assetPathPrefix}/32435.svg`;
const imgAllIcons1 = `${assetPathPrefix}/3998c.svg`;
const imgEllipse61 = `${assetPathPrefix}/89bb4.png`;
const imgEllipse48 = `${assetPathPrefix}/2ebc9.png`;
const imgGroup1 = `${assetPathPrefix}/fcf77.svg`;
const imgAllIcons2 = `${assetPathPrefix}/48e91.svg`;
const imgFrame1 = `${assetPathPrefix}/4bc8a.svg`;
const imgAllIcons3 = `${assetPathPrefix}/bf777.svg`;
const imgNavigationBarIcons = `${assetPathPrefix}/8ce76.svg`;
const imgNavigationBarIcons1 = `${assetPathPrefix}/e491e.svg`;
const imgNavigationBarIcons2 = `${assetPathPrefix}/d9a90.svg`;
const imgNavigationBarIcons3 = `${assetPathPrefix}/3c6fb.svg`;
const imgNavigationBarIcons4 = `${assetPathPrefix}/7414a.svg`;
const imgNavigationBarIcons5 = `${assetPathPrefix}/8bdb8.svg`;
const imgNavigationBarIcons6 = `${assetPathPrefix}/f7df7.svg`;
const imgNavigationBarIcons7 = `${assetPathPrefix}/50c5f.svg`;
const imgNavigationBarIcons8 = `${assetPathPrefix}/67536.svg`;
const imgNavigationBarIcons9 = `${assetPathPrefix}/7dee9.svg`;
const imgNavigationBarIcons10 = `${assetPathPrefix}/5019a.svg`;
const imgNavigationBarIcons11 = `${assetPathPrefix}/2f967.svg`;
const imgNavigationBarIcons12 = `${assetPathPrefix}/74db0.svg`;
const imgFrame2 = `${assetPathPrefix}/85093.svg`;
const imgFrame3 = `${assetPathPrefix}/30952.svg`;
const imgFrame4 = `${assetPathPrefix}/ce62c.svg`;
const imgFrame5 = `${assetPathPrefix}/d41e6.svg`;
const imgFrame6 = `${assetPathPrefix}/4282f.svg`;
const imgFrame7 = `${assetPathPrefix}/0fee1.svg`;
const imgFrame8 = `${assetPathPrefix}/3aaa7.svg`;
const imgFrame9 = `${assetPathPrefix}/e3746.svg`;
const imgFrame10 = `${assetPathPrefix}/5e914.svg`;
const imgNavigationBarIcons13 = `${assetPathPrefix}/115fb.svg`;
const imgFrame11 = `${assetPathPrefix}/dfbe6.svg`;
const imgFrame12 = `${assetPathPrefix}/b10ad.svg`;
const imgLateInEarlyOut = `${assetPathPrefix}/415bb.svg`;
const imgAllIcons4 = `${assetPathPrefix}/2ca65.svg`;
const imgAllIcons5 = `${assetPathPrefix}/c9ecc.svg`;
const imgFrame13 = `${assetPathPrefix}/0d136.svg`;
const imgFrame14 = `${assetPathPrefix}/86452.svg`;
const imgIconContainer = `${assetPathPrefix}/2353f.svg`;
const imgLateInEarlyOut1 = `${assetPathPrefix}/b94b7.svg`;
const imgAllIcons6 = `${assetPathPrefix}/60868.svg`;
const imgFrame15 = `${assetPathPrefix}/35d5a.svg`;
const imgFrame16 = `${assetPathPrefix}/a902e.svg`;
const imgFrame17 = `${assetPathPrefix}/fa7b5.svg`;
const imgLateArrivalsIcon = `${assetPathPrefix}/39055.svg`;
const imgGourmetCoreValues = `${assetPathPrefix}/9df55.svg`;
const imgFrame18 = `${assetPathPrefix}/601ff.svg`;
const imgNavigationBarIcons14 = `${assetPathPrefix}/c563e.svg`;
const imgNavigationBarIcons15 = `${assetPathPrefix}/b095f.svg`;
const imgIconImage = `${assetPathPrefix}/c123a.svg`;
const imgNavigationBarIcons16 = `${assetPathPrefix}/6cf92.svg`;
const imgNavigationBarIcons17 = `${assetPathPrefix}/bdc39.svg`;

type AllIconsProps = {
  className?: string;
  property1?: "Calendar" | "Clock";
};

function AllIcons({ className, property1 = "Calendar" }: AllIconsProps) {
  const isClock = property1 === "Clock";
  return (
    <div className={className || "relative size-[24px]"} id={isClock ? "node-666_431" : "node-666_312"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isClock ? imgProperty1Clock : imgProperty1Calendar} />
    </div>
  );
}

type NavigationBarIconsProps = {
  className?: string;
  greyColor?: "Home" | "g-REC (Recruitment) Logo";
};

function NavigationBarIcons({ className, greyColor = "Home" }: NavigationBarIconsProps) {
  const isGRecRecruitmentLogo = greyColor === "g-REC (Recruitment) Logo";
  return (
    <div className={className || "relative size-[24px]"} id={isGRecRecruitmentLogo ? "node-666_1944" : "node-666_1888"}>
      {greyColor === "Home" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGreyColorHome} />}
      {isGRecRecruitmentLogo && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex h-[22px] items-start justify-center left-1/2 top-1/2"  >
          <div className="h-[22px] relative shrink-0 w-[18px]" >
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex h-[22.05px] items-center justify-center left-[calc(50%+0.8px)] top-[calc(50%+0.03px)] w-[16px]" >
              <div className="h-[21.242px] relative shrink-0 w-[15.879px]" >
                <div className="absolute h-[21.242px] left-0 top-0 w-[15.879px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGVector} />
                </div>
              </div>
            </div>
            <div className="absolute left-[1.68px] size-[8px] top-0"  >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchCandidate} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type HeaderProps = {
  className?: string;
  property1?: "Default";
};

function Header({ className, property1 = "Default" }: HeaderProps) {
  return (
    <div className={className || "bg-[#fff5ee] content-stretch flex items-center justify-between px-[64px] py-[16px] relative rounded-br-[4px] rounded-tr-[4px] w-[1440px]"} >
      <div className="content-stretch flex gap-[4.8px] items-start relative shrink-0"  >
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"  >
          <div className="col-1 h-[36.976px] ml-0 mt-0 relative row-1 w-[19.726px]"  >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#455a64] text-[30.4px] whitespace-nowrap" >
          ESS
        </p>
      </div>
      <div className="content-stretch flex items-center justify-end relative shrink-0"  >
        <div className="flex flex-row items-center self-stretch" >
          <div className="bg-white content-stretch flex gap-[12px] h-full items-center px-[12px] py-[8px] relative rounded-[4px] shrink-0 w-[400px]" >
            <div className="relative shrink-0 size-[20px]"  >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons} />
            </div>
            <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic overflow-hidden relative shrink-0 text-[#757575] text-[14px] text-ellipsis whitespace-nowrap" >
              Search...
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[48px] items-center justify-end relative shrink-0"  >
        <div className="relative shrink-0 size-[24px]"  >
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" >
          <div className="relative shrink-0 size-[50px]" >
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="50" src={imgEllipse60} width="50" />
          </div>
          <div className="relative shrink-0 size-[24px]"  >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons1} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="bg-[#fafafa] relative size-full"  >
      <Header className="-translate-x-1/2 absolute bg-[#fff5ee] content-stretch flex items-center justify-between left-1/2 px-[64px] py-[16px] rounded-br-[4px] rounded-tr-[4px] top-0 w-[1440px]" />
      <Header className="-translate-x-1/2 absolute bg-[#fff5ee] content-stretch flex items-center justify-between left-1/2 px-[64px] py-[16px] rounded-br-[4px] rounded-tr-[4px] top-0 w-[1440px]" />
      <Header className="-translate-x-1/2 absolute bg-[#fff5ee] content-stretch flex items-center justify-between left-1/2 px-[64px] py-[16px] rounded-br-[4px] rounded-tr-[4px] top-0 w-[1440px]" />
      <Header className="-translate-x-1/2 absolute bg-[#fff5ee] content-stretch flex items-center justify-between left-1/2 px-[64px] py-[16px] rounded-br-[4px] rounded-tr-[4px] top-0 w-[1440px]" />
      <div className="-translate-x-1/2 absolute bg-[#455a64] content-stretch flex h-[80px] items-center justify-between left-1/2 px-[64px] py-[16px] rounded-br-[4px] rounded-tr-[4px] top-0 w-[1440px]"  >
        <div className="content-stretch flex gap-[4.8px] items-start relative shrink-0"  >
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"  >
            <div className="col-1 h-[36.975px] ml-0 mt-0 relative row-1 w-[19.726px]"  >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[30.4px] text-white whitespace-nowrap" >
            ESS
          </p>
        </div>
        <div className="content-stretch flex items-center justify-end relative shrink-0"  >
          <div className="flex flex-row items-center self-stretch" >
            <div className="bg-white content-stretch flex gap-[12px] h-full items-center px-[12px] py-[8px] relative rounded-[4px] shrink-0 w-[400px]" >
              <div className="relative shrink-0 size-[20px]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons2} />
              </div>
              <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic overflow-hidden relative shrink-0 text-[#757575] text-[14px] text-ellipsis whitespace-nowrap" >
                Search...
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[48px] items-center justify-end relative shrink-0"  >
          <div className="relative shrink-0 size-[24px]"  >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
          </div>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0" >
            <div className="relative shrink-0 size-[50px]" >
              <img alt="" className="absolute block inset-0 max-w-none size-full" height="50" src={imgEllipse61} width="50" />
            </div>
            <div className="relative shrink-0 size-[24px]"  >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons3} />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex gap-[16px] items-start left-1/2 top-[96px] w-[1400px]"  >
        <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex items-start justify-center px-[8px] py-[24px] relative rounded-[20px] shrink-0 w-[72px]"  >
          <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-w-px relative"  >
            <div className="bg-[rgba(0,137,123,0.1)] border border-[#00897b] border-solid content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons1} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons2} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons3} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons4} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons5} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <NavigationBarIcons className="relative shrink-0 size-[24px] z-[2]" greyColor="g-REC (Recruitment) Logo" />
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons6} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons7} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons8} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons9} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons10} />
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] isolate items-center p-[16px] relative rounded-[12px] shrink-0 w-full"  >
              <div className="relative shrink-0 size-[24px] z-[2]"  >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons11} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative"  >
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-center min-w-px p-[24px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center min-h-px relative w-full"  >
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"  >
                  <div className="flex flex-row items-center self-stretch" >
                    <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter',sans-serif] font-semibold gap-[12px] h-full items-start justify-center leading-[1.5] not-italic relative shrink-0 text-[16px] w-[286px] whitespace-nowrap" >
                      <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0"  >
                        <p className="relative shrink-0 text-[#37474f]" >
                          Leslie Alexander
                        </p>
                        <p className="relative shrink-0 text-[#757575]" >
                          Senior Software Engineer
                        </p>
                      </div>
                      <p className="relative shrink-0 text-[#00897b]" >
                        EMP-2024-0156
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] flex-row items-center self-stretch" >
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-center justify-center min-w-px relative" >
                      <div className="content-stretch drop-shadow-[0px_0.8px_1.2px_rgba(0,0,0,0.15),0px_0.8px_0.8px_rgba(0,0,0,0.3)] flex items-center relative shrink-0"  >
                        <div className="relative shrink-0 size-[120px]" >
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="120" src={imgEllipse48} width="120" />
                        </div>
                      </div>
                      <div className="absolute border-[#f3f4f6] border-[0.5px] border-solid content-stretch flex isolate items-center justify-center left-[230px] overflow-clip px-[16px] py-[8px] rounded-[8px] top-0"  >
                        <div className="relative shrink-0 size-[24px] z-[1]"  >
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons12} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative"  >
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                      <div className="relative shrink-0 size-[20px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                          max.steele@company.com
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                      <div className="relative shrink-0 size-[20px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                          Head Office Lahore
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative"  >
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                      <div className="relative shrink-0 size-[20px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                          Information Technology
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                      <div className="relative shrink-0 size-[20px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                          1 yr 9 mos 3 days
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-w-px relative"  >
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#f7b500] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Apply Leave
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#3a7afe] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Mark Attendance
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#17bebb] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Attendance Request
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#5c6bc0] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Download Payslip
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#7e57c2] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame10} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Change Shift
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
                  <div className="bg-[#43a047] content-stretch flex items-center p-[16px] relative rounded-[1000px] shrink-0"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons13} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Profile Update
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-col gap-[16px] h-[442px] items-center p-[24px] relative rounded-[16px] shrink-0 w-[424px]"  >
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"  >
                <div className="content-stretch flex gap-[6px] h-[24px] items-center relative shrink-0 w-full"  >
                  <AllIcons className="relative shrink-0 size-[24px]" property1="Clock" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      Today Attendance
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
                  <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-center min-w-px p-[12px] relative rounded-[12px] self-stretch"  >
                    <div className="bg-[#43a047] content-stretch flex items-center p-[8px] relative rounded-[1000px] shrink-0"  >
                      <div className="relative shrink-0 size-[16px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0"  >
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] whitespace-nowrap"  >
                        <p className="font-['Inter',sans-serif] font-medium relative shrink-0 text-[#37474f]" >
                          Clock In
                        </p>
                        <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                          10:25 AM
                        </p>
                      </div>
                      <div className="bg-[rgba(67,160,71,0.1)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0"  >
                        <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#43a047] text-[14px] whitespace-nowrap" >
                          <p className="leading-[1.5]">Late In</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-center min-w-px p-[12px] relative rounded-[12px] self-stretch"  >
                    <div className="bg-[#db5254] content-stretch flex items-center p-[8px] relative rounded-[1000px] shrink-0"  >
                      <div className="relative shrink-0 size-[16px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame12} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0"  >
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] whitespace-nowrap"  >
                        <p className="font-['Inter',sans-serif] font-medium relative shrink-0 text-[#37474f]" >
                          Clock Out
                        </p>
                        <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                          05:10 PM
                        </p>
                      </div>
                      <div className="bg-[rgba(228,51,38,0.1)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0"  >
                        <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e43326] text-[14px] whitespace-nowrap" >
                          <p className="leading-[1.5]">Short Out</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"  >
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full"  >
                    <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                        Yesterday
                      </p>
                    </div>
                    <div className="bg-[rgba(228,51,38,0.1)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0"  >
                      <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e43326] text-[14px] whitespace-nowrap" >
                        <p className="leading-[1.5]">Absent</p>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter',sans-serif] font-medium gap-[8px] items-center leading-[1.5] not-italic relative shrink-0 text-[14px] w-full whitespace-nowrap"  >
                    <div className="bg-[#f9f9f9] content-stretch flex items-center justify-between px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full"  >
                      <p className="relative shrink-0 text-[#37474f]" >
                        In
                      </p>
                      <p className="relative shrink-0 text-[#757575]" >
                        9:32 AM
                      </p>
                    </div>
                    <div className="bg-[#f9f9f9] content-stretch flex items-center justify-between px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full"  >
                      <p className="relative shrink-0 text-[#37474f]" >
                        Out
                      </p>
                      <p className="relative shrink-0 text-[#757575]" >
                        4:55 PM
                      </p>
                    </div>
                    <div className="bg-[#f9f9f9] content-stretch flex items-center justify-between px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full"  >
                      <p className="relative shrink-0 text-[#37474f]" >
                        Working Hours
                      </p>
                      <p className="relative shrink-0 text-[#757575]" >
                        7h 23m
                      </p>
                    </div>
                  </div>
                  <div className="bg-[rgba(255,179,0,0.1)] content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full"  >
                    <div className="relative shrink-0 size-[16px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLateInEarlyOut} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#ff8d28] text-[14px] whitespace-nowrap" >{`Late In & Early Out`}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-center min-w-px p-[24px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                <AllIcons className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  Monthly Rule Usage
                </p>
              </div>
              <div className="content-stretch flex gap-[12px] h-[90px] items-center relative shrink-0 w-full"  >
                <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col h-full items-center justify-center min-w-px px-[6px] relative rounded-[16px]"  >
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter',sans-serif] font-medium gap-[4px] items-center leading-[1.5] not-italic relative shrink-0 whitespace-nowrap"  >
                    <p className="relative shrink-0 text-[#37474f] text-[14px]" >
                      Late/Early
                    </p>
                    <p className="relative shrink-0 text-[#43a047] text-[16px]" >
                      3/4
                    </p>
                  </div>
                </div>
                <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col h-full items-center justify-center min-w-px px-[6px] relative rounded-[16px]"  >
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter',sans-serif] font-medium gap-[4px] items-center leading-[1.5] not-italic relative shrink-0 whitespace-nowrap"  >
                    <p className="relative shrink-0 text-[#37474f] text-[14px]" >
                      Short
                    </p>
                    <p className="relative shrink-0 text-[#ff383c] text-[16px]" >
                      1/4
                    </p>
                  </div>
                </div>
                <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col h-full items-center justify-center min-w-px px-[6px] relative rounded-[16px]"  >
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter',sans-serif] font-medium gap-[4px] items-center leading-[1.5] not-italic relative shrink-0 whitespace-nowrap"  >
                    <p className="relative shrink-0 text-[#37474f] text-[14px]" >
                      Half
                    </p>
                    <p className="relative shrink-0 text-[#ff8d28] text-[16px]" >{` 1/0`}</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"  >
                <div className="content-stretch flex items-center relative shrink-0"  >
                  <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >{`Attendance `}</p>
                </div>
                <div className="content-stretch flex gap-[16px] h-[130px] items-start relative shrink-0 w-full"  >
                  <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px]"  >
                    <div className="border-0 border-[#43a047] border-solid content-stretch flex items-center p-[6px] relative rounded-[28px] shrink-0"  >
                      <div className="relative shrink-0 size-[24px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons4} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      15
                    </p>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[14px] whitespace-nowrap" >
                      Present
                    </p>
                  </div>
                  <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px]"  >
                    <div className="border-0 border-[#ff383c] border-solid content-stretch flex items-center p-[6px] relative rounded-[28px] shrink-0"  >
                      <div className="relative shrink-0 size-[24px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons5} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      1
                    </p>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[14px] whitespace-nowrap" >
                      Absent
                    </p>
                  </div>
                  <div className="bg-[#f9f9f9] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px]"  >
                    <div className="border-0 border-[#1a237e] border-solid content-stretch flex items-center p-[6px] relative rounded-[28px] shrink-0"  >
                      <div className="relative shrink-0 size-[23px]"  >
                        <div className="absolute left-0 size-[23px] top-0"  >
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame13} />
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                      2
                    </p>
                    <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[14px] whitespace-nowrap" >
                      Leaves
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] border border-[#455a64] border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-h-px px-[12px] py-[8px] relative rounded-[8px] w-full"  >
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0"  >
                  <div className="relative shrink-0 size-[20px]"  >
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame14} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[14px] whitespace-nowrap" >
                    Shift Time
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[14px] whitespace-nowrap" >
                  10:00-18:00
                </p>
              </div>
            </div>
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full"  >
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"  >
                  <div className="flex flex-row items-center self-stretch" >
                    <div className="content-stretch flex gap-[12px] h-full items-center relative shrink-0" >
                      <div className="relative shrink-0 size-[24px]"  >
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconContainer} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                        Annual Leaves
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full"  >
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"  >
                    <div className="content-stretch flex items-center relative shrink-0 w-[100px]"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        Casual
                      </p>
                    </div>
                    <div className="bg-[#fafafa] content-stretch flex flex-[1_0_0] h-[10px] items-center min-w-px relative rounded-[20px]"  >
                      <div className="bg-[#f7c948] h-full relative rounded-[28px] shrink-0 w-[150px]"   />
                    </div>
                    <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        <span className="leading-[1.5] text-[#f7c948]">{`08 `}</span>
                        <span className="leading-[1.5]">/14</span>
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"  >
                    <div className="content-stretch flex items-center relative shrink-0 w-[100px]"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        Medical
                      </p>
                    </div>
                    <div className="bg-[#fafafa] content-stretch flex flex-[1_0_0] h-[10px] items-center min-w-px relative rounded-[20px]"  >
                      <div className="bg-[#3a7ca5] h-full relative rounded-[28px] shrink-0 w-[188px]"   />
                    </div>
                    <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        <span className="leading-[1.5] text-[#3a7ca5]">{`05 `}</span>
                        <span className="leading-[1.5]">/08</span>
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"  >
                    <div className="content-stretch flex items-center relative shrink-0 w-[100px]"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        Others
                      </p>
                    </div>
                    <div className="bg-[#fafafa] content-stretch flex flex-[1_0_0] h-[10px] items-center min-w-px relative rounded-[20px]"  >
                      <div className="bg-[#9747ff] h-full relative rounded-[28px] shrink-0 w-[30px]"   />
                    </div>
                    <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#757575] text-[14px] whitespace-nowrap" >
                        <span className="leading-[1.5] text-[#9747ff]">{`01 `}</span>
                        <span className="leading-[1.5]">/00</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px relative w-full"  >
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"  >
                  <div className="bg-[rgba(255,56,60,0.1)] content-stretch flex items-center p-[6px] relative rounded-[1000px] shrink-0"  >
                    <div className="flex items-center justify-center relative shrink-0" >
                      <div className="flex-none rotate-180">
                        <div className="relative size-[16px]" >
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLateInEarlyOut1} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                    Deductions
                  </p>
                </div>
                <div className="content-stretch flex gap-[12px] h-[98px] items-center relative shrink-0 w-full"  >
                  <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[8px] h-full items-center justify-center px-[6px] relative rounded-[16px] shrink-0 w-[120px]"  >
                    <div className="relative shrink-0 size-[20px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAllIcons6} />
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center leading-[1.5] not-italic relative shrink-0 whitespace-nowrap"  >
                      <p className="font-['Inter',sans-serif] font-medium relative shrink-0 text-[#37474f] text-[14px]" >
                        Deduction
                      </p>
                      <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#ff383c] text-[16px]" >
                        Rs. ****
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter',sans-serif] font-medium leading-[1.5] min-w-px not-italic relative text-[#37474f] text-[16px]" >
                    Reason: Half IN exceeded allowance
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"  >
            <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-w-px relative"  >
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame15} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[16px] whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                    Avg In
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#37474f]" >
                    10:00 AM
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame16} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[16px] whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                    Short Hours
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#37474f]" >
                    8.5
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-w-px relative"  >
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame17} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[16px] whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                    Avg Out
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#37474f]" >
                    07:00 PM
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLateArrivalsIcon} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center not-italic relative shrink-0 whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#757575] text-[16px]" >
                    Late Arrivals
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#37474f] text-[0px]" >
                    <span className="leading-[1.5] text-[16px]">10</span>
                    <span className="font-['Inter',sans-serif] font-normal leading-[1.5] text-[#757575] text-[16px]">{` (days)`}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-w-px relative"  >
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGourmetCoreValues} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[16px] whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                    Avg Hours
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#37474f]" >
                    8.5
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px px-[6px] py-[24px] relative rounded-[16px] self-stretch"  >
                <div className="relative shrink-0 size-[24px]"  >
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame18} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[16px] whitespace-nowrap"  >
                  <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[#757575]" >
                    On-time arrival
                  </p>
                  <p className="font-['Inter',sans-serif] font-semibold relative shrink-0 text-[#43a047]" >
                    98.55 %
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip p-[24px] relative rounded-[16px]"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  My Profile
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons12} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Info Required
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The company requires a new CNIC as the current one has expired.
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0"  >
                    <div className="bg-white border border-[#00897b] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                      <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00897b] text-[14px] whitespace-nowrap" >
                        <p className="leading-[1.5]">Update</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  g Handbook
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons14} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          New Policy Added
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        Please acknowledge this before December 25, otherwise, your account will be locked.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#00897b] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00897b] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Read</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip p-[24px] relative rounded-[16px]"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  Benefits
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons15} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Salary Transferred
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The salary has been released; please confirm or acknowledge it.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#00897b] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00897b] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Acknowledge</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip p-[24px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  g Recruitment
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconImage} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >{`Upcoming Interview `}</p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        You have an interview scheduled for 4:00 PM today.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#00897b] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00897b] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Join</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"  >
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip px-[24px] py-[16px] relative rounded-[16px]"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  Separation
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons16} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Resignation Update
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The salary has been released; please confirm or acknowledge it.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#00897b] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#00897b] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip px-[24px] py-[16px] relative rounded-[16px] self-stretch"  >
              <div className="content-stretch flex flex-col items-start relative shrink-0"  >
                <p className="[word-break:break-word] font-['Inter',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] whitespace-nowrap" >
                  Support
                </p>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons17} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Ticket Created #51089526
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The salary has been released; please confirm or acknowledge it.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#1a237e] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#1a237e] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">New</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons17} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Ticket Created #51089529
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The feedback survey results are now available for analysis.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#1a237e] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#1a237e] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">New</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons17} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Ticket Created #51089527
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The server outage has been resolved; please review the system performance.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#43a047] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#43a047] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Resolved</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full"  >
                <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full"  >
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative"  >
                    <div className="relative shrink-0 size-[24px]"  >
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNavigationBarIcons17} />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative"  >
                      <div className="content-stretch flex items-center justify-center relative shrink-0"  >
                        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#37474f] text-[16px] w-[280px]" >
                          Ticket Created #51089528
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content]" >
                        The new feature request has been submitted for review.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#ffb300] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0"  >
                    <div className="[word-break:break-word] flex flex-col font-['Inter',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#ffb300] text-[14px] whitespace-nowrap" >
                      <p className="leading-[1.5]">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// The dashboard is designed at 1440px wide; show the top 1440 x 900 viewport, scaled to fit.
const W = 1440
const H = 900

export default function GessDashboard() {
  const wrap = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const update = () => setScale(el.clientWidth / W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={wrap} role="img" aria-label="gESS employee dashboard" style={{ width: '100%', aspectRatio: `${W} / ${H}`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ width: W, height: 2000, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
        <Dashboard />
      </div>
    </div>
  )
}
