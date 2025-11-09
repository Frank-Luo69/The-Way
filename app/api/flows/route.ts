// The Way (一道) - 流程API路由

import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

// 获取流程列表
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const searchParams = request.nextUrl.searchParams;
    
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const isPublic = searchParams.get('isPublic');
    const authorId = searchParams.get('authorId');
    
    const skip = (page - 1) * pageSize;
    
    // 构建查询条件
    const where: any = {};
    
    if (category) {
      where.category = category;
    }
    
    if (difficulty) {
      where.difficulty = difficulty;
    }
    
    if (isPublic !== null) {
      where.isPublic = isPublic === 'true';
    }
    
    if (authorId) {
      where.authorId = authorId;
    } else if (!session) {
      // 未登录用户只能看到公开的流程
      where.isPublic = true;
    }
    
    // 获取流程列表
    const flows = await prisma.flow.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true
          }
        },
        _count: {
          select: {
            ratings: true,
            executions: true
          }
        }
      }
    });
    
    // 获取总数
    const total = await prisma.flow.count({ where });
    
    // 格式化响应数据
    const formattedFlows = flows.map(flow => ({
      id: flow.id,
      title: flow.title,
      description: flow.description,
      category: flow.category,
      difficulty: flow.difficulty,
      estimatedTime: flow.estimatedTime,
      isPublic: flow.isPublic,
      isPublished: flow.isPublished,
      price: flow.price,
      rating: flow.rating,
      ratingCount: flow._count.ratings,
      usageCount: flow._count.executions,
      tags: flow.tags as string[],
      author: flow.author,
      createdAt: flow.createdAt,
      updatedAt: flow.updatedAt,
      version: flow.version
    }));
    
    return NextResponse.json({
      success: true,
      data: {
        items: formattedFlows,
        total,
        page,
        pageSize,
        hasNext: skip + pageSize < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('获取流程列表失败:', error);
    return NextResponse.json(
      { success: false, error: '获取流程列表失败' },
      { status: 500 }
    );
  }
}

// 创建新流程
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: '请先登录' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    const {
      title,
      description,
      category,
      difficulty,
      estimatedTime,
      tags,
      steps,
      isPublic,
      price
    } = body;
    
    // 验证必填字段
    if (!title || !category || !difficulty || !steps || steps.length === 0) {
      return NextResponse.json(
        { success: false, error: '请填写必要信息' },
        { status: 400 }
      );
    }
    
    // 创建流程
    const flow = await prisma.flow.create({
      data: {
        title,
        description,
        authorId: session.user.id,
        category,
        difficulty,
        estimatedTime: estimatedTime || 0,
        tags: tags || [],
        isPublic: isPublic || false,
        isPublished: isPublic || false,
        price: price || null,
        steps: {
          create: steps.map((step: any, index: number) => ({
            stepNumber: index + 1,
            title: step.title,
            description: step.description,
            estimatedTime: step.estimatedTime || null,
            prerequisites: step.prerequisites || [],
            tips: step.tips || [],
            commonMistakes: step.commonMistakes || [],
            media: step.media || [],
            subSteps: step.subSteps || []
          }))
        }
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true
          }
        },
        steps: true
      }
    });
    
    return NextResponse.json({
      success: true,
      data: flow
    });
  } catch (error) {
    console.error('创建流程失败:', error);
    return NextResponse.json(
      { success: false, error: '创建流程失败' },
      { status: 500 }
    );
  }
}