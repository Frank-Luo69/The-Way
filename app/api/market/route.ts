// The Way (一道) - 市场API路由

import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 获取市场流程列表
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const rating = parseFloat(searchParams.get('rating') || '0');
    const isFree = searchParams.get('isFree');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    
    const skip = (page - 1) * pageSize;
    
    // 构建查询条件
    const where: any = {
      isPublic: true,
      isPublished: true
    };
    
    if (category) {
      where.category = category;
    }
    
    if (difficulty) {
      where.difficulty = difficulty;
    }
    
    if (rating > 0) {
      where.rating = {
        gte: rating
      };
    }
    
    if (isFree !== null) {
      if (isFree === 'true') {
        where.price = null;
      } else {
        where.price = {
          not: null
        };
      }
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' as const } },
        { description: { contains: search, mode: 'insensitive' as const } },
        { tags: { array_contains: search } }
      ];
    }
    
    // 排序配置
    const orderBy: any = {};
    
    switch (sortBy) {
      case 'rating':
        orderBy.rating = sortOrder as 'asc' | 'desc';
        break;
      case 'usageCount':
        orderBy.usageCount = sortOrder as 'asc' | 'desc';
        break;
      case 'title':
        orderBy.title = sortOrder as 'asc' | 'desc';
        break;
      default:
        orderBy.createdAt = sortOrder as 'asc' | 'desc';
    }
    
    // 获取流程列表
    const flows = await prisma.flow.findMany({
      where,
      skip,
      take: pageSize,
      orderBy,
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
      version: flow.version,
      isPurchased: false, // 需要根据用户登录状态判断
      isFavorite: false // 需要根据用户登录状态判断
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
    console.error('获取市场流程列表失败:', error);
    return NextResponse.json(
      { success: false, error: '获取市场流程列表失败' },
      { status: 500 }
    );
  }
}

// 搜索建议
export async function POST(request: NextRequest) {
  try {
    const { query, type } = await request.json();
    
    if (!query || query.length < 2) {
      return NextResponse.json({
        success: true,
        data: []
      });
    }
    
    let suggestions: any[] = [];
    
    switch (type) {
      case 'flow':
        const flows = await prisma.flow.findMany({
          where: {
            isPublic: true,
            isPublished: true,
            title: {
              contains: query,
              mode: 'insensitive' as const
            }
          },
          take: 5,
          select: {
            id: true,
            title: true,
            category: true
          }
        });
        
        suggestions = flows.map(flow => ({
          type: 'flow',
          text: flow.title,
          data: flow
        }));
        break;
        
      case 'tag':
        const tags = await prisma.tag.findMany({
          where: {
            name: {
              contains: query,
              mode: 'insensitive' as const
            }
          },
          take: 5,
          select: {
            name: true,
            usageCount: true
          }
        });
        
        suggestions = tags.map(tag => ({
          type: 'tag',
          text: tag.name,
          data: tag
        }));
        break;
        
      case 'user':
        const users = await prisma.user.findMany({
          where: {
            name: {
              contains: query,
              mode: 'insensitive' as const
            }
          },
          take: 5,
          select: {
            id: true,
            name: true,
            avatar: true
          }
        });
        
        suggestions = users.map(user => ({
          type: 'user',
          text: user.name,
          data: user
        }));
        break;
        
      default:
        // 综合搜索
        const [flowResults, tagResults] = await Promise.all([
          prisma.flow.findMany({
            where: {
              isPublic: true,
              isPublished: true,
              title: {
                contains: query,
                mode: 'insensitive' as const
              }
            },
            take: 3,
            select: {
              id: true,
              title: true,
              category: true
            }
          }),
          prisma.tag.findMany({
            where: {
              name: {
                contains: query,
                mode: 'insensitive' as const
              }
            },
            take: 2,
            select: {
              name: true,
              usageCount: true
            }
          })
        ]);
        
        suggestions = [
          ...flowResults.map(flow => ({
            type: 'flow',
            text: flow.title,
            data: flow
          })),
          ...tagResults.map(tag => ({
            type: 'tag',
            text: tag.name,
            data: tag
          }))
        ];
    }
    
    return NextResponse.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('获取搜索建议失败:', error);
    return NextResponse.json(
      { success: false, error: '获取搜索建议失败' },
      { status: 500 }
    );
  }
}