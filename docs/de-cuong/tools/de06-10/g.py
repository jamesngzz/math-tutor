import math
def foot(P,A,B):
    ax,ay=A;bx,by=B;px,py=P;dx,dy=bx-ax,by-ay;t=((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy);return (round(ax+t*dx,3),round(ay+t*dy,3))
def inter(P1,P2,P3,P4):
    x1,y1=P1;x2,y2=P2;x3,y3=P3;x4,y4=P4;d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4)
    t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d;return (round(x1+t*(x2-x1),3),round(y1+t*(y2-y1),3))
d=lambda P,Q:math.dist(P,Q)
# De7 B4
A,B,C,D=(0,4),(-2,0),(2,0),(0,0);print('7.4 E',foot(D,A,B),'F',foot(D,A,C))
# De8 B3
A,B,C=(0,4),(-1,0),(4,0);M=(1.5,0);E=foot(B,A,M);F=foot(C,A,M);print('8.3 M',M,'E',E,'F',F,'BE',d(B,E),'CF',d(C,F),'CE',d(C,E),'BF',d(B,F),'AB<AC',d(A,B)<d(A,C))
# De9 B4
A,B,C=(0,4),(-1,0),(1,0);D=(-7.5,0);print('9.4 DA',d(D,A),'DC',d(D,C));BD=d(B,D);u=((A[0]-D[0])/d(A,D),(A[1]-D[1])/d(A,D));E=(round(A[0]+BD*u[0],3),round(A[1]+BD*u[1],3));Fm=((D[0]+E[0])/2,(D[1]+E[1])/2);print('9.4 E',E,'F',Fm,'CD',d(C,D),'CE',d(C,E))
ang=lambda P,V,Q:math.degrees(math.acos(((P[0]-V[0])*(Q[0]-V[0])+(P[1]-V[1])*(Q[1]-V[1]))/d(P,V)/d(Q,V)))
print('9.4 EAC',ang(E,A,C),'ABD',ang(A,B,D),'angle A',ang(B,A,C))
# De10 B5
A,B,C,M=(0,4),(-4,0),(4,0),(0,0);D=(-1.5,0);H=foot(B,A,D);K=foot(C,A,D);I=inter(A,M,C,K);print('10.5 H',H,'K',K,'I',I,'BH',d(B,H),'AK',d(A,K))
# DI perpendicular AC?
v1=(I[0]-D[0],I[1]-D[1]);v2=(C[0]-A[0],C[1]-A[1]);print(' DI.AC',v1[0]*v2[0]+v1[1]*v2[1]);print(' HKM',ang(H,K,M),'MKC',ang(M,K,C))
# De10 B4
A=(0,3);B=(0,0)
# M = A + r(cos-50,sin-50) = B + s(cos30,sin30)
c1,s1=math.cos(math.radians(-50)),math.sin(math.radians(-50));c2,s2=math.cos(math.radians(30)),math.sin(math.radians(30))
# r c1 - s c2 = 0 ; 3 + r s1 - s s2 = 0
det=c1*(-s2)-(-c2)*s1;r=(0*(-s2)-(-c2)*(-3))/det;Mx=A[0]+r*c1;My=A[1]+r*s1;print('10.4 M',round(Mx,3),round(My,3),'AMB',ang(A,(Mx,My),B))
